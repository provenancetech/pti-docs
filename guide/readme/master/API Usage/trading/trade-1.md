---
title: "Execute a Trade"
slug: "trade-1"
excerpt: ""
hidden: false
createdAt: "Fri Dec 13 2024 14:10:24 GMT+0000 (Coordinated Universal Time)"
updatedAt: "2026-12-09T19:55:51.000Z"
---
Executing a currency or digital asset conversion on **Fiant** is a two-step process: first request a live price **Estimate**, then submit the **Trade** execution request which will create a market order.

***

## Prerequisites

1. The user must be created ([Create a User](https://developers.platform.fiant.io/v1.0.209/reference/addauser)) and approved for the KYC tier required for trading (see [User Assessment](https://developers.platform.fiant.io/v1.0.209/docs/user-assessment-2)).
2. The user must have both a source wallet and a destination wallet provisioned ([Create a Wallet for a User](https://developers.platform.fiant.io/v1.0.209/reference/createwallet)).
3. The source wallet must have sufficient `available` balance to cover the trade amount and any fees (see [Wallets](https://developers.platform.fiant.io/v1.0.209/docs/wallets-1)).
4. Device signals must be collected on the client via `Fiant.init()` so you can forward the `x-pti-session-id` header (see [Device & Risk data collection](https://developers.platform.fiant.io/v1.0.209/docs/device)).

***

## Step 1: Request a Trade Estimate

Before executing a trade, request an estimate from your backend so you can present the conversion rate, fees, and expected payout to the user.

1. Send a signed `POST` request to `/v1/transactions/trade/estimate` specifying:
   * `sourceWalletId`: The wallet holding the asset to sell (e.g., `USD`).
   * `destinationWalletId`: The wallet receiving the purchased asset (e.g., `USDC`).
   * `amount`: The amount to convert.

2. Inspect the response payload, which returns:
   * `estimatedFillPricePerUnit`**:** The estimated conversion rate
   * `amount`**:** The net amount the user will receive in their destination wallet

***

## Step 2: Submit the Trade Execution

Once the user confirms the trade in your UI, execute the trade from your backend:

1. Send a signed `POST` request to `/v1/transactions/trade` referencing the `sourceWalletId`, `destinationWalletId`, `amount`, and the user's `x-pti-session-id` header.
2. Fiant immediately locks the source funds (`available` → `locked`), runs automated compliance screening (`TRANSACTION_MONITORING`), and executes the conversion.
3. Upon settlement, Fiant deducts the source wallet balance, credits the destination wallet's `available` balance, and emits a `TRANSACTION_STATUS` webhook:
   * `transactionType`: `"TRADE"`
   * `status`: `"SETTLED"`

***

## Error Handling & Best Practices

* **Market Orders:** The trade can be executed/filled at a different price than the estimate, so always check the actual rate after trade execution.
* **Insufficient Available Balance:** Verify that the user's funds are in `available` status (not `pending` ACH clearing or `staked`) prior to calling `/v1/transactions/trade`.

See the Trading Crypto recipe for a full code example:

<Recipe slug="trading-currencies" title="Trading currencies" />

<br />

<br />
