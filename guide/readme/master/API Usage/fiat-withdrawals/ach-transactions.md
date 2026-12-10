---
title: "ACH Transactions"
slug: "ach-transactions"
excerpt: ""
hidden: false
createdAt: "Tue Dec 17 2024 16:15:46 GMT+0000 (Coordinated Universal Time)"
updatedAt: "2026-12-09T19:45:00.000Z"
---
Fiant supports Automated Clearing House (**ACH**) bank transfers for both **Deposits (ACH Pull)** and **Withdrawals (ACH Push)** on `USD` wallets.

***

## Prerequisites

1. The user must be created ([Create a User](https://developers.platform.fiant.io/v1.0.209/reference/addauser)) and approved for the KYC tier required for ACH transactions (see [User Assessment](https://developers.platform.fiant.io/v1.0.209/docs/user-assessment-2)).
2. The user must have an active `USD` wallet ([Create a Wallet for a User](https://developers.platform.fiant.io/v1.0.209/reference/createwallet)).
3. The user must have an external bank account linked as a **Payment Information** record ([Create a User’s Payment Information)](https://developers.platform.fiant.io/v1.0.209/reference/adduserpaymentinformation).
4. Device signals must be collected on the client via `Fiant.init()` so you can include the `x-pti-session-id` header (see [Device & Risk data collection](https://developers.platform.fiant.io/v1.0.209/docs/device)).

***

## 1. ACH Deposits (ACH Pull)

An **ACH Pull** debits funds from the user's linked external bank account and credits their Fiant `USD` wallet once clearing completes.

### Step-by-Step Workflow

1. **Initiate the Deposit:**
   Send a signed `POST` request from your backend to `/v1/transactions/deposit` referencing the destination `walletId`, source `paymentInformationId`, and `amount` (with the `x-pti-session-id` header).
2. **Compliance Screening & Origination:**
   Fiant evaluates the request (`TRANSACTION_MONITORING`) and submits the ACH debit entry to the banking network.
3. **Clearing Hold & Settlement:**
   Incoming funds appear in the wallet's `pending` balance while clearing (typically **T+1 to T+2 business days**) and move to `available` once settled.

### ACH Deposit Lifecycle States

| Status                              | Wallet Balance Impact  | Description                                                                                               |
| :---------------------------------- | :--------------------- | :-------------------------------------------------------------------------------------------------------- |
| `PENDING`                           | No change              | Request received and queued for compliance screening.                                                     |
| `PROCESSING`                        | Reflected in `pending` | Approved and submitted to the ACH network (ODFI).                                                         |
| `CLEARING_FUNDS`                    | Held in `pending`      | Temporary clearing hold while awaiting ACH return window completion.                                      |
| `SETTLED`                           | Moves to `available`   | Funds have cleared and can be traded, transferred, or withdrawn.                                          |
| `RETURNED`**&#x20;/&#x20;**`FAILED` | Removed from `pending` | Bank rejected or returned the debit (inspect `paymentStatusDetail` for NACHA return codes such as `R01`). |

> **Walkthrough:** See the [ACH Pull Deposit](https://developers.platform.fiant.io/v1.0.209/recipes/ach-pull-deposit-1) recipe for a full code example, and use the [Sandbox ACH Actions](https://developers.platform.fiant.io/v1.0.209/reference/performaction) endpoint to simulate settlement or returns during testing.

***

## 2. ACH Withdrawals (ACH Push)

An **ACH Push** sends funds from the user's Fiant `USD` wallet to their linked external bank account.

### Step-by-Step Workflow

1. **Verify Available Balance:**
   Confirm the user's `USD` wallet has sufficient `available` balance to cover the withdrawal amount and any applicable fees (see [Wallets](https://developers.platform.fiant.io/v1.0.209/docs/wallets-1)).
2. **Initiate the Withdrawal:**
   Send a signed `POST` request from your backend to [Create a Withdrawal (Fiat or Crypto)](https://developers.platform.fiant.io/v1.0.209/reference/withdrawal) (`POST /v1/transactions/withdrawal`) with the source `walletId`, destination `paymentInformationId`, and `x-pti-session-id` header.
3. **Balance Locking & Settlement:**
   Fiant immediately moves the withdrawal amount from `available` to `locked`, submits the ACH credit via our banking partner, and deducts the funds upon settlement.

### ACH Withdrawal Lifecycle States

| Status                              | Wallet Balance Impact            | Description                                                             |
| :---------------------------------- | :------------------------------- | :---------------------------------------------------------------------- |
| `PENDING`                           | Moves `available` → `locked`     | Request accepted; funds are reserved while screening runs.              |
| `PROCESSING`                        | Remains in `locked`              | Approved and transmitted to the ACH network.                            |
| `SETTLED`                           | Deducted from `locked` & `total` | Funds delivered to the destination bank account.                        |
| `FAILED`**&#x20;/&#x20;**`REJECTED` | Released `locked` → `available`  | Withdrawal failed or was blocked; reserved funds return to `available`. |

***

## Important ACH Rules

* **Account Ownership:** Linked bank accounts must match the legal name of the verified Fiant user profile (`PERSON` or `BUSINESS`).
