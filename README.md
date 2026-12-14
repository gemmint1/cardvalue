# CardValue private online preview

1. Create a private GitHub repository and upload the contents of this folder (package.json must be at the repository root). Do not upload any actual .env files.
2. Sign in to Vercel, choose Add New > Project, import the repository, and select Next.js. Use a plan appropriate for commercial use.
3. Add environment variables: CARDVALUE_PREVIEW_PASSWORD (a strong random ASCII password), OPENAI_API_KEY (your private API key), and optionally OPENAI_MODEL (defaults to gpt-4.1-mini). Set them for the deployment environment. Never commit or share secrets.
4. Deploy and open the URL Vercel supplies. Sign in with username preview and your chosen password. Without a password the app intentionally refuses access. Without an API key manual features still work.
5. Test photo identification, manual comparable sales, and saving a card. Photos must total less than 2.9 MB. Collection data stays in the browser. AI results are estimates, not authentication or grading.

This is a private test build, not a public commercial release. Do not distribute the preview password. Before public launch add individual authentication, durable rate limits and spending controls, privacy policy and deletion controls, cloud storage, licensed sales data and payments. AI API calls can incur charges. Review dependency security and test the production build before deployment.