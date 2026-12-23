This is a starter template for [Learn Next.js](https://nextjs.org/learn).

## Fiant SDK token endpoint

`public/fiant.js` sends a demo bearer token to `/api/generateToken` via `generateTokenOptions`. Run the sample backend (`examples/PythonBackendApp`) with `EXAMPLE_AUTH_TOKEN` set, and set `EXAMPLE_AUTH_TOKEN` in `public/fiant.js` to the same value. In production, send your logged-in user's access token instead and verify it on your backend.
