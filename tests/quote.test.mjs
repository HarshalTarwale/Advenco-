import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const code = ts.transpileModule(fs.readFileSync('src/app/api/quote/route.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const valid = { name: 'Test Customer', email: 'customer@example.test', phone: '07000 000000', postcode: 'LS27 8EB', message: 'Two kitchen windows, please.', website: '' };
const id = '12345678-1234-1234-1234-123456789abc';
function route(env = {}, fetch = async () => { throw new Error('Unexpected external request'); }) {
  const exports = {};
  vm.runInNewContext(code, { exports, process: { env }, Request, Response, URL, Buffer, AbortSignal, fetch });
  return exports.POST;
}
function request(body = valid, extraHeaders = {}) {
  return new Request('https://advenco.example/api/quote', {
    method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://advenco.example', 'Idempotency-Key': id, ...extraHeaders },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}
const configured = { RESEND_API_KEY: 'test-key', QUOTE_FROM_EMAIL: 'quotes@example.test', QUOTE_TO_EMAIL: 'team@example.test' };

test('unconfigured mail delivery returns an error, never success', async () => {
  const response = await route()(request());
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /Email this enquiry instead/);
});

test('only the Resend API key is required when using Advenco defaults', async () => {
  let payload;
  const send = route({ RESEND_API_KEY: 'test-key' }, async (_url, options) => {
    payload = JSON.parse(options.body);
    return Response.json({ id: 'accepted' });
  });
  assert.equal((await send(request())).status, 200);
  assert.equal(payload.from, 'Advenco Website <website@advencoblindsandshutters.co.uk>');
  assert.deepEqual(payload.to, ['info@advencoblindsandshutters.co.uk']);
  assert.equal(payload.reply_to, valid.email);
});

test('blank overrides use defaults and a whitespace-only key does not send', async () => {
  assert.equal((await route({ RESEND_API_KEY: '   ' })(request())).status, 503);
  let payload;
  const send = route({ RESEND_API_KEY: '  test-key  ', QUOTE_FROM_EMAIL: ' ', QUOTE_TO_EMAIL: ' ' }, async (_url, options) => {
    assert.equal(options.headers.Authorization, 'Bearer test-key');
    payload = JSON.parse(options.body);
    return Response.json({ id: 'accepted' });
  });
  assert.equal((await send(request())).status, 200);
  assert.equal(payload.from, 'Advenco Website <website@advencoblindsandshutters.co.uk>');
  assert.deepEqual(payload.to, ['info@advencoblindsandshutters.co.uk']);
});

test('rejects missing, malformed and excessive enquiry fields before delivery', async () => {
  for (const patch of [ { name: ' ' }, { name: 'Name\r\nBcc: bad@example.test' }, { email: 'invalid' }, { postcode: '' }, { message: '' }, { message: 'x'.repeat(4001) }, { phone: 'x'.repeat(41) }, { website: 'spam' } ]) {
    assert.equal((await route(configured)(request({ ...valid, ...patch }))).status, 400);
  }
});

test('rejects cross-origin requests, invalid JSON and oversized bodies', async () => {
  assert.equal((await route()(request(valid, { Origin: 'https://other.example' }))).status, 403);
  assert.equal((await route()(request('{bad json'))).status, 400);
  assert.equal((await route()(request([]))).status, 400);
  assert.equal((await route()(request(valid, { 'Content-Type': 'text/plain' }))).status, 415);
  assert.equal((await route()(request('x'.repeat(16001)))).status, 413);
  assert.equal((await route()(request(valid, { 'Idempotency-Key': 'invalid' }))).status, 400);
});

test('delivery uses server configuration and preserves the visitor reply address and message', async () => {
  let captured;
  const send = route(configured, async (url, options) => {
    captured = { url, options };
    return Response.json({ id: 'provider-message-id' });
  });
  const response = await send(request({ ...valid, name: '  Test Customer  ', message: 'A <blind> & a shutter\nSecond line' }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(captured.url, 'https://api.resend.com/emails');
  assert.equal(captured.options.headers.Authorization, 'Bearer test-key');
  assert.equal(captured.options.headers['Idempotency-Key'], id);
  const payload = JSON.parse(captured.options.body);
  assert.deepEqual(payload.to, ['team@example.test']);
  assert.equal(payload.from, 'quotes@example.test');
  assert.equal(payload.reply_to, valid.email);
  assert.match(payload.text, /Name: Test Customer\n/);
  assert.match(payload.text, /A <blind> & a shutter\nSecond line/);
  assert.equal(payload.html, undefined);
});

test('provider rejection, malformed acceptance and network failure never report success', async () => {
  for (const send of [async () => Response.json({ error: 'rejected' }, { status: 422 }), async () => Response.json({}), async () => { throw new Error('Network timeout'); }]) {
    const response = await route(configured, send)(request());
    assert.equal(response.status, 502);
    assert.equal((await response.json()).ok, undefined);
  }
});

test('limits repeated requests without issuing another provider call', async () => {
  let calls = 0;
  const send = route(configured, async () => { calls++; return Response.json({ id: 'accepted' }); });
  for (let i = 0; i < 5; i++) assert.equal((await send(request())).status, 200);
  assert.equal((await send(request())).status, 429);
  assert.equal(calls, 5);
});
