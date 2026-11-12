# Resend quote emails

The website's quote form sends through Resend from the server-only `POST /api/quote` handler. No browser-side API key or additional package is needed.

## Complete the Resend account setup

1. In [Resend Domains](https://resend.com/domains), add `advencoblindsandshutters.co.uk` as a sending domain. Add the DNS records shown by Resend to the domain's DNS provider and wait for the sending domain to show as verified. Resend's [domain verification guide](https://resend.com/docs/dashboard/domains/introduction) explains the process.
2. Create an API key in [Resend API Keys](https://resend.com/api-keys). A key with sending access to the verified domain is sufficient.
3. Add it to the root `.env.local` file:

   ```dotenv
   RESEND_API_KEY=re_your_actual_key
   ```

4. Restart the local server. For production, add the same variable in the hosting provider's server environment and restart or redeploy the application.

The key is the only required application setting. The sending domain must also be verified in the Resend account; adding a key does not perform domain verification.

## Email routing

| Setting | Default |
| --- | --- |
| From | `Advenco Website <website@advencoblindsandshutters.co.uk>` |
| To | `info@advencoblindsandshutters.co.uk` |
| Reply-To | The customer's email from the enquiry form |
| Subject | `Website quote enquiry` |

The email includes the customer's name, email, phone, postcode and message. The customer address is used as Reply-To so the team's reply goes to the customer while the sender remains on the verified domain.

To change the sender or receiving inbox, set these optional variables:

```dotenv
QUOTE_FROM_EMAIL="Advenco Website <website@advencoblindsandshutters.co.uk>"
QUOTE_TO_EMAIL=info@advencoblindsandshutters.co.uk
```

If using a sending subdomain instead of the root domain, verify that exact subdomain in Resend and change `QUOTE_FROM_EMAIL` to an address on it. Receiving email does not need to be enabled in Resend for this integration; the destination remains the existing business inbox.

`.env.local` is ignored by Git. Keep the API key in server-only environment variables; do not add a `NEXT_PUBLIC_` prefix.

## Confirm delivery after adding the key

Submit one enquiry through the website and check the receiving inbox and the Resend email logs. Reply to the received message to confirm that the reply address is the customer. API acceptance produces the form success message; check the inbox or delivery log to confirm final delivery.

If sending fails, the form retains the details and offers a prefilled email link. Missing credentials, provider errors and timeouts never produce a success message. Validation, spam controls and retry idempotency remain enabled.

Automated tests use mocked Resend responses and send no real emails. Run `npm test`, `npm run lint`, and `npm run build` for local checks.
