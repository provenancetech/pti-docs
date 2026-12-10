---
title: "Transactions"
slug: "financial-transactions"
excerpt: ""
hidden: false
createdAt: "Fri Dec 13 2024 14:10:24 GMT+0000 (Coordinated Universal Time)"
updatedAt: "2026-12-09T19:41:28.000Z"
---
A **Transaction** represents any movement or conversion of funds on the **Fiant** platform. Every transaction belongs to a `User` and records changes across one or more [Wallets](https://developers.platform.fiant.io/v1.0.209/docs/wallets-1) or [Payment Information](https://developers.platform.fiant.io/v1.0.209/docs/definitions) sources.

***

## Supported Transaction Types

Fiant supports **4** core transaction categories:

1. **Deposits:** Move funds *into* a user's Fiant wallet from an external source:
   * **ACH Pull:** Debit a linked external bank account (see [ACH Transactions](https://developers.platform.fiant.io/v1.0.209/docs/ach-transactions)).
   * **Wire:** Receive funds into a wallet's Virtual Bank Account (see [Wire Deposits](https://developers.platform.fiant.io/v1.0.209/docs/wire-deposits)).
   * **Crypto Deposit:** Receive on-chain digital assets into a wallet's `depositAddress` (see [Crypto Deposits](https://developers.platform.fiant.io/v1.0.209/docs/crypto-deposits)).
   * **Card Payment:** Fund via debit or credit card.
2. **Withdrawals:** Move funds *out* of a user's Fiant wallet to an external destination:
   * **ACH Push:** Send fiat to a linked external bank account (see [ACH Transactions](https://developers.platform.fiant.io/v1.0.209/docs/ach-transactions)).
   * **Wire Withdrawal:** Send domestic bank wires (see [Wire Withdrawals](https://developers.platform.fiant.io/v1.0.209/docs/wire-withdrawal)).
   * **Crypto Withdrawal:** send digital assets on-chain to an external address (see [Crypto Withdrawals](https://developers.platform.fiant.io/v1.0.209/docs/withdrawal-1)).
3. **Internal Transfers:** Move funds instantaneously between two Fiant wallets—either between two different users (peer-to-peer) or between a user wallet and a platform wallet (see [Internal Transfers](https://developers.platform.fiant.io/v1.0.209/docs/internal-transfers)).
4. **Trades:** Convert one currency or digital asset into another within a user's wallets, such as converting `USD` to `USDC` (see [Trading](https://developers.platform.fiant.io/v1.0.209/docs/trading) and [Execute a Trade](https://developers.platform.fiant.io/v1.0.209/docs/trade-1)).

***

## Common Transaction Requirements

Before submitting any transaction request from your backend:

1. **User & Assessment Tier:** The user must exist ([Create a User](https://developers.platform.fiant.io/v1.0.209/reference/addauser)) and hold an `ACCEPTED` assessment tier sufficient for the transaction's  value and type (see [User Assessment](https://developers.platform.fiant.io/v1.0.209/docs/user-assessment-2)).
2. **Device Telemetry (**`x-pti-session-id`**):** For user-initiated transactions, collect device signals via `Fiant.init()` on the client and forward the `sessionId` in the `x-pti-session-id` request header (see [Device & Risk data collection](https://developers.platform.fiant.io/v1.0.209/docs/device)).

***

## Transaction Lifecycle & Webhooks

Most transactions execute asynchronously and emit two webhook event types to your backend (see [Webhook Definitions](https://developers.platform.fiant.io/v1.0.209/docs/webhook-definitions)):

* `TRANSACTION_MONITORING`**:** Indicates whether automated AML and fraud screening `AUTHORIZED` or `REJECTED` the request.
* `TRANSACTION_STATUS`**:** Tracks settlement progress across lifecycle states (`PENDING` → `PROCESSING` → `CLEARING_FUNDS` → `SETTLED`, or terminal error states `FAILED` / `RETURNED` / `REJECTED`).
