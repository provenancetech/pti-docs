---
title: "User Management"
slug: "user-management"
excerpt: "Fiant enables you to manage your user base with us enabling you to initiate regulated activities on their behalf"
hidden: false
createdAt: "Fri Dec 13 2024 14:10:24 GMT+0000 (Coordinated Universal Time)"
updatedAt: "2026-12-09T20:16:22.000Z"
---
Every individual or business customer on your platform must be registered as a **User** in **Fiant** before you can provision wallets, verify identity, or execute regulated transactions on their behalf.

***

## Core User Lifecycle Operations

### 1. Create a User

Register a new individual (`PERSON` / `INDIVIDUAL`) or legal entity (`BUSINESS`) using the [Create a User](https://developers.platform.fiant.io/v1.0.209/reference/addauser) endpoint (`POST /v1/users`).

* Returns a unique `userId` that anchors all subsequent wallets, assessments, payment methods, and transactions.
* You can create a minimal user record upfront during onboarding and progressively collect additional KYC/KYB attributes as the user unlocks higher transaction tiers.

### 2. Retrieve User Records

* **Get a Single User:** Call [Get a User by ID](https://developers.platform.fiant.io/v1.0.209/reference/getuser) (`GET /v1/users/{userId}`) to inspect a user's profile status and collected attributes. *(Note: Sensitive PII fields are masked or omitted from read responses for security.)*
* **List All Users:** Call [Get the list of your Users](https://developers.platform.fiant.io/v1.0.209/reference/getlistofusers) (`GET /v1/users`) with pagination parameters to browse or audit your user base.

### 3. Update User Information (`PATCH` vs. `PUT`)

Fiant provides two distinct endpoints for updating an existing user profile—choose the one that matches your data-handling pattern:

* **Incremental Update (Recommended):** Use [Add information to a User](https://developers.platform.fiant.io/v1.0.209/reference/mergeuserinfo) (`PATCH /v1/users/{userId}`) to append or modify specific fields without altering existing profile data.
* **Full Overwrite:** Use [Overwrite all User’s information](https://developers.platform.fiant.io/v1.0.209/reference/updateuser) (`PUT /v1/users/{userId}`) to replace the entire user record. **Warning:** Any fields omitted from a `PUT` request body will be cleared.

***

## Managing User Payment Information

A user's **Payment Information** objects represent their linked external funding sources and payout destinations (bank accounts, debit/credit cards, and external crypto wallet addresses).

* **Hosted Elements:** Use Fiant's pre-built UI Elements (`ADD_BANK_ACCOUNT`, `ADD_CREDIT_CARD`, `ADD_CRYPTO_WALLET`) via `Fiant.form(...)` to capture sensitive payment credentials directly inside a compliant iframe (see [Front-End SDK Usage](https://developers.platform.fiant.io/v1.0.209/docs/front-end-sdk-usage)).
* **Direct API Management:** You can also manage payment methods programmatically from your backend:
  * [Create a User’s Payment Information](https://developers.platform.fiant.io/v1.0.209/reference/adduserpaymentinformation) *(not supported for credit cards)*
  * [Get a User’s Payment Information objects](https://developers.platform.fiant.io/v1.0.209/reference/getuserpaymentinformations)
  * [Get a User’s Payment Information by ID](https://developers.platform.fiant.io/v1.0.209/reference/getuserpaymentinformation)
  * [Update a User’s Payment Information](https://developers.platform.fiant.io/v1.0.209/reference/updatepaymentinformation) *(not supported for credit cards)*
  * [Delete a User’s Payment Information](https://developers.platform.fiant.io/v1.0.209/reference/deleteuserpaymentinformations)

***

## Next Steps & Recipes

* **Code Walkthrough:** See the [Manage your users](https://developers.platform.fiant.io/v1.0.209/recipes/manage-your-users) recipe for end-to-end code examples.
* **Identity Verification:** Proceed to [User Assessment](https://developers.platform.fiant.io/v1.0.209/docs/user-assessment-2) to evaluate users for compliance tiers (`KYC` / `KYB`).
* **Asset Accounts:** Provision fiat and digital asset balances in [Wallets](https://developers.platform.fiant.io/v1.0.209/docs/wallets-1).
