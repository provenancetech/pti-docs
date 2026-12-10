---
title: "Wire Deposits"
slug: "wire-deposits"
excerpt: ""
hidden: false
createdAt: "Fri Dec 13 2024 14:10:24 GMT+0000 (Coordinated Universal Time)"
updatedAt: "2026-12-04T20:49:17.000Z"
---
Fiant enables users to fund their `USD` wallets via externally originated **Wire transfer&#x20;**&#x64;eposits by provisioning a dedicated **Virtual Bank Account (VBA)** on the user's wallet.

***

## Creating a Virtual Bank Account

A **Virtual Bank Account** assigns unique routing and account numbers directly to a user's `USD` wallet. Once created, the user can initiate a **Wire transfer** from any external bank account using those routing and account details.

### Prerequisites

1. The user must be created (`POST /v1/users`) and approved for the KYC tier required for fiat wire  deposits (see [User Assessment](https://developers.platform.fiant.io/v1.0.209/docs/user-assessment-2)).
2. The user must have an active `USD` wallet (`POST /v1/users/{userId}/wallets`).

### Step-by-Step Workflow

1. **Provision the Virtual Bank Account:**
   Call the [Create a virtual bank account for a Wallet](https://developers.platform.fiant.io/v1.0.209/reference/createwalletvirtualbankaccount) endpoint.
   ```http
   POST /v1/users/{userId}/wallets/{walletId}/virtual-bank-account
   ```
2. **Display Account Details to the User:**
   Present the returned routing number, account number, account type, and beneficiary/bank details in your application UI.
3. **User Initiates External Transfer:**<br />The user initiates a **Domestic Wire** from their external banking portal to the provided Virtual Bank Account details.
4. **Automatic Settlement & Webhook Notification:**
   When Fiant's banking partner receives the incoming funds, Fiant automatically credits the user's `USD` wallet (`available` balance) and sends a `TRANSACTION_STATUS` webhook to your server:
   * `transactionType`: `"DEPOSIT"`
   * `status`: `"SETTLED"`

***

## Lifecycle & Settlement Notes

* **No Return Risk (Wires):** Incoming wire transfers settle immediately upon receipt without a `CLEARING_FUNDS` hold period.
* **Name Matching:** Ensure the user instructs their originating bank to send funds from an account titled in the same legal name as their verified Fiant user profile to avoid compliance holds or rejections.

<Recipe slug="wire-deposit" title="Wire Deposit" />

<br />

<br />
