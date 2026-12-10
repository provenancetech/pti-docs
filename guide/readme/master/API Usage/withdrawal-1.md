---
title: "Crypto Withdrawals"
slug: "withdrawal-1"
excerpt: ""
hidden: false
createdAt: "Fri Dec 13 2024 14:10:24 GMT+0000 (Coordinated Universal Time)"
updatedAt: "2026-12-09T19:50:01.000Z"
---
Fiant enables users to withdraw supported digital assets (such as `USDC` or `SOL`) from their Fiant cryptocurrency wallet to an external blockchain address.

***

## Initiating a Crypto Withdrawal

Before a user can withdraw cryptocurrency on-chain, the destination wallet address must be registered as a **Payment Information** record on the user's profile.

### Prerequisites

1. The user must be created ([Create a User](https://developers.platform.fiant.io/v1.0.209/reference/addauser)) and approved for the KYC tier required for crypto withdrawals (see [User Assessment](https://developers.platform.fiant.io/v1.0.209/docs/user-assessment-2)).
2. The user must have an active wallet ([Create a Wallet for a User](https://developers.platform.fiant.io/v1.0.209/reference/createwallet)) for the target asset and network with sufficient `available` balance—note that `staked` or `locked` funds cannot be withdrawn until unstaked or released (see [Wallets](https://developers.platform.fiant.io/v1.0.209/docs/wallets-1)).
3. Device signals must be collected on the client via `Fiant.init()` so you can pass the `x-pti-session-id` header (see [Device & Risk data collection](https://developers.platform.fiant.io/v1.0.209/docs/device)).

### Step-by-Step Workflow

1. **Register the External Crypto Address:**
   Link the destination blockchain address (and destination tag/memo, if required by the network) to the user's profile using either:
   * **Hosted Element:** Render the `ADD_CRYPTO_WALLET` Element via `Fiant.form(...)` and capture the returned `paymentInformationId` (`createdId`). See the [Element - Add Crypto Wallet](https://developers.platform.fiant.io/v1.0.209/recipes/element-add-crypto-wallet) recipe.
   * **Direct API:** Call [Create a User’s Payment Information](https://developers.platform.fiant.io/v1.0.209/reference/adduserpaymentinformation) from your backend.

2. **Submit the Crypto Withdrawal Request:**
   From your backend, send a signed `POST` request to the [Create a Withdrawal (Fiat or Crypto)](https://developers.platform.fiant.io/v1.0.209/reference/withdrawal) endpoint specifying the source `walletId`, destination `paymentInformationId`, and `amount`:
   ```http
   POST /v1/transactions/withdrawal
   ```
   Include the user's `x-pti-session-id` header collected from the Front-End SDK.

3. **Balance Locking & Compliance Screening:**
   Upon receiving the request, Fiant moves the withdrawal amount from `available` to `locked` and performs automated AML/wallet-risk screening (`TRANSACTION_MONITORING`).

4. **On-Chain Broadcast & Webhook Notification:**
   Once authorized, Fiant broadcasts the transaction to the blockchain. When confirmed on-chain, the `locked` and `total` balances are deducted and your backend receives a `TRANSACTION_STATUS` webhook containing the on-chain transaction hash:
   * `transactionType`: `"WITHDRAWAL"`
   * `status`: `"SETTLED"`

***

## Important Network & Safety Rules

* **Network Matching is Mandatory:** The destination external address must support the exact `currency` and `network` of the source Fiant wallet (for example, withdrawing `USDC` from a `solana` wallet requires a valid Solana address). On-chain transfers are irreversible, and sending funds to an incompatible network address can result in permanent loss of funds.
* **Travel Rule & Tier Requirements:** Depending on the transaction USD value and jurisdiction, higher KYC tiers or beneficiary wallet attestation may be required before the withdrawal is authorized.
* **Staked Assets:** For Proof-of-Stake assets like `SOL`, ensure the user has sufficient `available` (unstaked) balance before submitting a withdrawal request.
