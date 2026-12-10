---
title: "Overview"
slug: "components"
excerpt: ""
hidden: false
createdAt: "Fri Dec 13 2024 14:10:24 GMT+0000 (Coordinated Universal Time)"
updatedAt: "2026-12-04T00:22:20.000Z"
---
Welcome to the **Fiant** developer documentation. Fiant provides modular, compliant financial infrastructure that enables you to onboard users, hold fiat and digital asset balances, process ACH and card payments, and execute stablecoin conversions—all while minimizing your regulatory and PCI compliance footprint.

***

## Platform Components

Fiant consists of four primary integration components:

### 1. Core REST API

A JSON-over-HTTPS API used by your backend server to manage resources and execute transactions:

* **Users & Assessment:** Create individual or business users, submit KYC/KYB data, and manage compliance tiers.
* **Wallets & Balances:** Provision multi-currency wallets (e.g., `USD`, `USDC`) and query real-time `available`, `pending`, and `locked` balances.
* **Payment Information:** Manage linked external funding sources and payout destinations (bank accounts, debit/credit cards, and external crypto wallets).
* **Transactions:** Initiate deposits (ACH pull, card, wire, crypto), withdrawals (ACH push, wire, crypto), internal transfers, and fiat-to-stablecoin trades.

### 2. Backend SDKs

Official server-side SDKs that simplify request signing, JWS generation, and API calls:

* Node.js / TypeScript
* Python
* Java

*(See [Access & Keys](https://developers.platform.fiant.io/v1.0.209/docs/keys) for repository links and setup instructions.)*

### 3. Front-End SDK & Hosted Elements

A lightweight JavaScript SDK (`Fiant.init` / `Fiant.form`) loaded in your web or mobile-webview application that handles two critical functions:

* **Device & Risk Fingerprinting:** Collects behavioral and device signals (`x-pti-session-id`) required for fraud prevention and compliance screening.
* **Hosted UI Elements:** Embeds secure, Fiant-hosted iframes directly into your UI to capture sensitive PII, bank credentials, card details, and KYC documents—keeping raw sensitive data off your servers.

### 4. Webhooks

Asynchronous HTTPS callbacks sent to your backend whenever an entity changes state (e.g., a user passes KYC, an ACH deposit settles, or a transaction is flagged for review).

***

## Environments & Base URLs

Fiant provides isolated environments for development, pre-production testing, and live production traffic. Use the corresponding domains across your backend configuration and Front-End SDK initialization:

| Environment           | REST API Base URL               | Web SDK Script URL                              | `fiantDomain` Config Value |
| :-------------------- | :------------------------------ | :---------------------------------------------- | :----------------------- |
| **Development**       | `https://api.dev.fiant.io`      | `https://sdk.dev.fiant.io/latest/index.js`      | `api.dev.fiant.io`       |
| **Staging (Sandbox)** | `https://api.staging.fiant.io`  | `https://sdk.staging.fiant.io/latest/index.js`  | `staging.fiant.io`       |
| **Production**        | `https://api.platform.fiant.io` | `https://sdk.platform.fiant.io/latest/index.js` | `platform.fiant.io`      |

***

## Quickstart Checklist

1. **Understand Terminology:** Review core objects, balance states, and fee models in [Definitions](https://developers.platform.fiant.io/v1.0.209/docs/definitions).
2. **Generate Keys:** Create your JWK keypair and register your public key in [Access & Keys](https://developers.platform.fiant.io/v1.0.209/docs/keys).
3. **Authenticate Requests:** Test your first signed API call using [Manually Signing a Request](https://developers.platform.fiant.io/v1.0.209/docs/signed-requests) or a Backend SDK.
4. **Configure Webhooks:** Set up a listener endpoint using [Webhook Definitions](https://developers.platform.fiant.io/v1.0.209/docs/webhook-definitions).
