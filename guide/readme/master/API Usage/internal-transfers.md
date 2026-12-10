---
title: "Internal Transfers"
slug: "internal-transfers"
excerpt: ""
hidden: false
createdAt: "Fri Dec 13 2024 14:10:24 GMT+0000 (Coordinated Universal Time)"
updatedAt: "2026-12-09T19:53:15.000Z"
---
**Internal Transfers** move funds instantaneously between two **Fiant** wallets without traversing external banking rails or public blockchains.

***

## Common Use Cases

* **Peer-to-Peer (P2P) Payments:** Transfer `USD` or supported digital assets from one user's wallet to another user's wallet on your platform.
* **Platform Revenue & Fee Sweeps:** Move funds between a user's wallet and a designated platform operational or fee-collection wallet.
* **Sub-Account Allocation:** Rebalance funds between two wallets of the same currency belonging to the same user.

***

## Initiating an Internal Transfer

### Prerequisites

1. Both the sender and recipient users must exist ([Create a User](https://developers.platform.fiant.io/v1.0.209/reference/addauser)) and hold an `ACCEPTED` assessment tier appropriate for the transfer's value (see [User Assessment](https://developers.platform.fiant.io/v1.0.209/docs/user-assessment-2)).
2. Both the source wallet and destination wallet must exist ([Create a Wallet for a User](https://developers.platform.fiant.io/v1.0.209/reference/createwallet)) and hold the **exact same&#x20;**`currency`**&#x20;and&#x20;**`network` (for example, `USD` to `USD`, or `USDC` on `SOLANA` to `USDC` on `SOLANA`).
3. The source wallet must have sufficient `available` balance to cover the transfer amount and any platform fees (see [Wallets](https://developers.platform.fiant.io/v1.0.209/docs/wallets-1)).
4. Device signals must be collected on the client via `Fiant.init()` so you can pass the `x-pti-session-id` header (see [Device & Risk data collection](https://developers.platform.fiant.io/v1.0.209/docs/device)).

### Step-by-Step Workflow

1. **Submit the Transfer Request:**
   From your backend, send a signed `POST` request to `/v1/transactions/transfer` specifying:
   * `sourceWalletId`: The sender's Fiant wallet ID.
   * `destinationWalletId`: The recipient's Fiant wallet ID.
   * `amount`: The principal amount to transfer.
   * `feeRecipients` *(optional)*: Any platform fee splits to route during execution.

2. **Compliance Screening (**`TRANSACTION_MONITORING`**):**
   Fiant evaluates both parties and the transaction amount against AML and velocity rules.

3. **Instant Ledger Settlement:**
   Once authorized, Fiant atomically debits the sender's `available` balance and credits the recipient's `available` balance, emitting a `TRANSACTION_STATUS` webhook:
   * `transactionType`: `"TRANSFER"`
   * `status`: `"SETTLED"`

***

## Important Rules & Constraints

* **Same-Asset Requirement:** Internal transfers do not perform currency conversion. To convert between two different assets (such as `USD` to `USDC`), use a `TRADE` transaction instead (see [Trading](https://developers.platform.fiant.io/v1.0.209/docs/trading)).
* **Zero Network Gas / Wire Fees:** Because ledger updates occur off-chain within Fiant, internal transfers settle immediately with no blockchain gas or banking wire delays.
