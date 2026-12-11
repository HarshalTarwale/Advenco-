import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3211";

export default defineConfig({
  testDir: "./tests/browser",
  fullyParallel: false,
  workers: 2,
  timeout: 360_000,
  expect: { timeout: 10_000 },
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    actionTimeout: 15_000,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop-chrome", use: { ...devices["Desktop Chrome"], channel: "chrome", viewport: { width: 1440, height: 1000 }, launchOptions: { args: ["--no-sandbox", "--disable-gpu", "--disable-software-rasterizer", "--in-process-gpu"] } } },
    { name: "iphone-webkit", use: { ...devices["iPhone 13"], browserName: "webkit", deviceScaleFactor: 1 } },
  ],
  webServer: process.env.PLAYWRIGHT_BASE_URL ? undefined : {
    command: "node node_modules/next/dist/bin/next start --port 3211",
    url: "http://127.0.0.1:3211",
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
