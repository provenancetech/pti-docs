---
title: "Wire Withdrawals"
slug: "wire-withdrawal"
excerpt: ""
hidden: false
createdAt: "Fri Dec 13 2024 14:10:24 GMT+0000 (Coordinated Universal Time)"
updatedAt: "2026-12-09T19:48:10.000Z"
---
Fiant allows users to withdraw `USD` from their Fiant wallet to an external domestic bank account via **Wire transfer**.

***

## Initiating a Wire Withdrawal

To send a wire transfer out of a user's `USD` wallet, you must first link the destination bank account as a **Payment Information** record on the user's profile and then submit a withdrawal request.

### Prerequisites

1. The user must be created ([Create a User](https://developers.platform.fiant.io/v1.0.209/reference/addauser)) and approved for the KYC tier required for fiat wire withdrawals (see [User Assessment](https://developers.platform.fiant.io/v1.0.209/docs/user-assessment-2)).
2. The user must have an active `USD` wallet ([Create a Wallet for a User](https://developers.platform.fiant.io/v1.0.209/reference/createwallet)) with sufficient `available` balance to cover the withdrawal amount and any applicable fees (see [Wallets](https://developers.platform.fiant.io/v1.0.209/docs/wallets-1)).
3. Device signals must be collected on the client via `Fiant.init()` so you can pass the `x-pti-session-id` header (see [Device & Risk data collection](https://developers.platform.fiant.io/v1.0.209/docs/device)).

### Step-by-Step Workflow

1. **Link the Destination Bank Account:**
   Register the external bank account and wire routing details (ABA routing number / SWIFT BIC, account number, and beneficiary bank information) using either:
   * **Hosted Element:** Render the `ADD_BANK_ACCOUNT` Element via `Fiant.form(...)` to capture bank details securely and receive the `paymentInformationId` (`createdId`). See the [Element - Add Bank Account](https://developers.platform.fiant.io/v1.0.209/recipes/element-add-bank-account) recipe.
   * **Direct API:** Call [Create a User’s Payment Information](https://developers.platform.fiant.io/v1.0.209/reference/adduserpaymentinformation) from your backend.

2. **Submit the Wire Withdrawal Request:**
   From your backend, send a signed `POST` request to the [Create a Withdrawal (Fiat or Crypto)](https://developers.platform.fiant.io/v1.0.209/reference/withdrawal) endpoint referencing the source `walletId` and destination `paymentInformationId`:
   ```http
   POST /v1/transactions/withdrawal
   ```
   Include the user's `x-pti-session-id` header collected from the Front-End SDK.

3. **Balance Locking & Compliance Screening:**
   Upon acceptance (`202 Accepted`), Fiant immediately moves the withdrawal amount from the wallet's `available` balance to `locked` while automated AML/fraud screening (`TRANSACTION_MONITORING`) runs.

4. **Settlement & Webhook Notification:**
   Once authorized and transmitted through Fiant's banking partner, the funds are deducted from the wallet's `total` and `locked` balances, and your backend receives a `TRANSACTION_STATUS` webhook:
   * `transactionType`: `"WITHDRAWAL"`
   * `status`: `"SETTLED"`

***

## Lifecycle & Settlement Notes

* **Lifecycle States:** Wire withdrawals typically progress through `PENDING` (funds locked) → `PROCESSING` (transmitted to banking partner) → `SETTLED` (funds deducted), or `FAILED` / `REJECTED` (funds released back to `available`).
* **Beneficiary Name Matching:** The destination bank account must be titled in the same legal name as the verified Fiant user profile (`PERSON` or `BUSINESS`) to avoid compliance holds or intermediary bank rejections.
* **Cutoff Times:** Wire requests submitted before the banking partner's daily cutoff window generally settle same-day; requests submitted after cutoff or on weekends/holidays process on the next business day.

See the Wire Withdrawal recipe for a complete code example:

<Recipe slug="wire-withdrawal" title="Wire Withdrawal" />
