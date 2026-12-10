---
title: "JWT Tokens"
slug: "jwt"
excerpt: ""
hidden: false
createdAt: "Fri Dec 13 2024 14:10:24 GMT+0000 (Coordinated Universal Time)"
updatedAt: "2026-12-02T20:32:31.000Z"
---
While server-to-server API calls use JWS request signing, client-side **Hosted Elements** require short-lived, single-use **JWT access tokens** (`accessToken`) so your frontend can securely initialize iframes without exposing your Private JWK.

***

## How the Token Exchange Works

1. Your frontend calls `Fiant.form(...)` to render a hosted Element (such as KYC or Add Bank Account).
2. The Fiant Web SDK automatically sends a `POST` request to your backend proxy endpoint (configured via `generateTokenPath` in `Fiant.init`).
3. Your backend authenticates the user's session in your own system, signs a request to Fiant's `POST /auth/jwt` endpoint, and returns the resulting `accessToken` to the Web SDK.

![](https://files.readme.io/8d4e837d8c4237a2596a67f69a46a868319213c5041e15fba66f06f364481be3-Screenshot_2024-12-05_at_10.00.05_AM.png)

***

## Requesting a JWT from Fiant

From your backend, send a signed `POST` request to `/v1/auth/jwt` specifying the target resource path (`url`) and HTTP method (`method`) the token is scoped to. Both fields are required.

### Request Example

```bash
curl -X POST "https://api.staging.fiant.io/v1/auth/jwt" \
  -H "Content-Type: application/json" \
  -H "Date: Wed, 15 Apr 2020 16:35:50 GMT" \
  -H "x-pti-client-id: YOUR_CLIENT_ID" \
  -H "x-pti-signature: YOUR_JWS_SIGNATURE" \
  -d '{
    "url": "/users/assessments",
    "method": "POST"
  }'
```

### Response Example

```json
{
  "accessToken": "eyJhbGciOiJSUzUxMiJ9...",
  "expiresAt": 1586972150,
  "tokenType": "JWT"
}
```

***

## Security Best Practices

* **Single-Use & Short-Lived:** Tokens are scoped to a specific endpoint and method, can be used only once, and expire one hour after issuance by default (the lifetime can be configured per client and per operation). Request a fresh token each time you launch an Element.
