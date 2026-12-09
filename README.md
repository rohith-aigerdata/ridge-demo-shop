# Ridge Demo Shop

A tiny storefront that Ridge's AI agents maintain in the Ridge demo: bugs
reported by monitoring, features requested by people, every change planned,
reviewed and deployed through Ridge.

```bash
npm install
npm test
npm start            # http://localhost:3000
```

Error tracking switches on when `SENTRY_DSN` is set (the platform injects it).

## Contributing

1. Install dependencies: `npm install`
2. Run the test suite: `npm test`
3. Start the server locally: `npm start` (serves on http://localhost:3000)

Keep changes small and in the existing style. Prices are integers in cents
everywhere in the code; only format them as currency in the storefront page.
Bug fixes should come with a regression test.
