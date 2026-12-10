---
title: "Trading"
slug: "trading"
excerpt: "Buy and Sell Crypto assets or convert Fiat to Stablecoins"
hidden: false
createdAt: "Fri Dec 13 2024 14:10:24 GMT+0000 (Coordinated Universal Time)"
updatedAt: "2026-12-09T19:55:12.000Z"
---
Fiant's **Trading** engine enables users to convert fiat currency (`USD`) into supported digital assets (such as `USDC` or `SOL`) and vice versa directly between their Fiant wallets.

***

## How Trading Works

A **Trade** exchanges a source asset from one Fiant wallet into a destination asset credited to another Fiant wallet owned by the same user:

* **Fiat-to-Crypto (On-Ramp):** Convert `USD` into `USDC`, `SOL`, or other supported tokens.
* **Crypto-to-Fiat (Off-Ramp):** Convert supported digital assets back into `USD` for holding or bank withdrawal.
* **Two-Step Execution Model:** Trades follow a **Estimate → Execute** flow so your UI can display an estimate of exchange rates, spread/network fees, and total debited/credited amounts before executing a market order.

***

## Prerequisites

1. **Approved KYC Tier:** The user must hold an `ACCEPTED` assessment tier sufficient for the trade's `usdValue` (see [User Assessment](https://developers.platform.fiant.io/v1.0.209/docs/user-assessment-2)).
2. **Source & Destination Wallets:** The user must have **both** a source wallet and a destination wallet created before requesting a quote or executing a trade (see [Create a Wallet for a User](https://developers.platform.fiant.io/v1.0.209/reference/createwallet)). For example, converting `USD` to `USDC` on Solana requires an active `USD` wallet and an active `USDC` (`SOLANA`) wallet.
3. **Cleared Balance:** The source wallet must hold sufficient `available` balance—funds in `pending` (such as an uncleared ACH deposit) or `staked` status cannot be traded (see [Wallets](https://developers.platform.fiant.io/v1.0.209/docs/wallets-1)).
4. **Device Telemetry:** Collect device signals via `Fiant.init()` on the client and forward the `x-pti-session-id` header (see [Device & Risk data collection](https://developers.platform.fiant.io/v1.0.209/docs/device)).

***

## Next Steps

* Follow the step-by-step quote and execution guide in [Execute a Trade](https://developers.platform.fiant.io/v1.0.209/docs/trade-1).
* Review a complete implementation example in the [Trading Crypto](https://developers.platform.fiant.io/v1.0.209/recipes/trading-currencies) recipe.

## Trading Pairs

| Type             | Trading Pair       |
| ---------------- | ------------------ |
| Fiat-to-Crypto   | USD↔BTC            |
| Fiat-to-Crypto   | USD↔ETH            |
| Fiat-to-Crypto   | USD↔SOL            |
| Fiat-to-Crypto   | USD↔POL            |
| Crypto-to-Crypto | BTC↔ETH            |
| Crypto-to-Crypto | BTC↔SOL            |
| Crypto-to-Crypto | BTC↔POL            |
| USDC Conversion  | USD↔USDC(ethereum) |
| USDC Conversion  | USD↔USDC(solana)   |
| USDC Conversion  | USD↔USDC(polygon)  |
