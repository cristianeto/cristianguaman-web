import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

// Visitors who have already answered, so the question does not sit on what other tests use.
const answered = {
  cookies: [],
  origins: [
    {
      origin: `http://localhost:${PORT}`,
      localStorage: [
        { name: "consent", value: JSON.stringify({ value: "rejected", at: Date.now() }) },
      ],
    },
  ],
};

export default defineConfig({
  testDir: "./e2e",
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: `http://localhost:${PORT}`, storageState: answered },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `pnpm build && pnpm start --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    // Never a real key in tests: a developer's .env.local must not send mail from them.
    env: { RESEND_API_KEY: "", NEXT_PUBLIC_GA_ID: "G-TEST" },
  },
});
