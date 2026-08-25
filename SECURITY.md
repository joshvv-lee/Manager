# Security baseline

This repository is currently public. The MVP therefore uses synthetic demo data only.

## Before connecting real work data

1. Move the application to a **private repository**.
2. Require authentication and allow only the owner's account.
3. Keep all provider secrets in server-side environment variables; never expose service-role or OAuth client secrets to the browser.
4. Enable database Row Level Security and scope every row to the authenticated user ID.
5. Request the minimum Google Calendar OAuth scopes required by the feature.
6. Do not send confidential work content to an AI provider by default. Add an explicit per-message opt-in or a redaction layer first.
7. Store an append-only activity history for auditability; avoid logging access tokens, prompts containing secrets, or calendar credentials.
8. Keep `.env.local`, tokens, exported calendar files, and production dumps out of Git.

## MVP policy

- Synthetic sample data only.
- No production API keys.
- No real calendar writes.
- No real employee, customer, infrastructure, or security data.
