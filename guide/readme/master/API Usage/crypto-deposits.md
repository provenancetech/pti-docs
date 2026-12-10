---
title: "Crypto Deposits"
slug: "crypto-deposits"
excerpt: ""
hidden: false
createdAt: "Fri Dec 13 2024 14:10:24 GMT+0000 (Coordinated Universal Time)"
updatedAt: "2026-12-04T21:15:37.000Z"
---
Fiant allows users to receive on-chain digital asset transfers directly into their cryptocurrency wallets by generating a dedicated blockchain `depositAddress` for each wallet.

***

## Creating a Wallet Deposit Address (`depositAddress`)

Before a user can send cryptocurrency from an external wallet or exchange into Fiant, you must provision a `depositAddress` on their target asset wallet.

### Prerequisites

1. The user must be created (`POST /v1/users`) and approved for the KYC tier required for crypto deposits (see [User Assessment](https://developers.platform.fiant.io/v1.0.209/docs/user-assessment-2)).
2. The user must have an active wallet for the specific `currency` and `network` they intend to deposit (e.g., `USDC` on `SOLANA` or `ETHEREUM`, or `SOL` on `SOLANA`).

### Step-by-Step Workflow

1. **Provision the Deposit Address:**
   Call the [Create a crypto deposit address](https://developers.platform.fiant.io/v1.0.209/reference/createwalletdepositaddress) endpoint from your backend (signed with your Private JWK):
   ```http
   POST /v1/users/{userId}/wallets/{walletId}/deposit-address
   ```
2. **Display the Address (and Memo/Tag) in Your UI:**
   Render the returned `depositAddress` (as both copyable text and a QR code) in your frontend. If the network requires a destination tag or memo, display it prominently alongside the address.
3. **User Broadcasts On-Chain Transfer:**
   The user sends funds from their external wallet or exchange to the `depositAddress` on the matching blockchain network.
4. **Confirmation & Webhook Notification:**
   Once the transaction reaches the required number of on-chain block confirmations, Fiant credits the wallet's `available` balance and notifies your backend via the `TRANSACTION_STATUS` webhook:
   * `transactionType`: `"DEPOSIT"`
   * `status`: `"SETTLED"`

***

## Important Network & Safety Rules

* **Network Matching is Mandatory:** Deposit addresses are strictly scoped to the wallet's configured `currency` and `network`. Sending tokens on an unsupported network (for example, sending ERC-20 `USDC` to a `SOLANA` deposit address) may result in permanent loss of funds. Always display the expected network clearly in your UI.
* **Reusable Addresses:** Once generated for a wallet, the `depositAddress` remains associated with that wallet for subsequent deposits on the same network.

See the Crypto Deposit Recipe for a complete code walkthrough:

<Recipe slug="crypto-deposit" title="Crypto Deposit" />

<br />

<br />
