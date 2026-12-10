---
title: "Definitions"
slug: "definitions"
excerpt: "This page defines the core domain objects, transaction types, and fee structures used throughout the **Fiant** API."
hidden: false
createdAt: "Fri Dec 13 2024 14:10:24 GMT+0000 (Coordinated Universal Time)"
updatedAt: "2026-12-02T19:59:20.000Z"
---
### User

A **User** represents an individual (`PERSON`) or legal entity (`BUSINESS`) onboarded onto your platform. Every wallet, payment method, assessment record, and transaction belongs to a `userId`.

### Assessment (KYC / KYB)

An **Assessment** is the identity verification and compliance screening record for a User. Assessments evaluate user-submitted data against regulatory rules and assign the user a **Tier** (e.g., Tier 1, Tier 2, Tier 3), which governs the transaction types and volume limits available to them.

### Transaction assessment

All transactions will be assessed by Fiant's risk engine before being executed. The assessment can be triggered individually via the API, but is also enforced prior to execution of any transaction.

### Wallet

A **Wallet** holds a user's balance for a specific currency or digital asset on a given network (for example, `USD`, or `USDC` on Ethereum, Polygon, or Solana). Each wallet tracks four balance states:

* `total`: The sum of all settled, pending, and locked funds in the wallet.
* `pending`: Incoming funds currently clearing (e.g., an ACH deposit in `CLEARING_FUNDS` status) that cannot yet be spent or withdrawn.
* `locked`: Funds reserved for an in-flight outgoing transaction (e.g., a pending withdrawal or open trade).
* `available`: Funds immediately available to trade, transfer, or withdraw (`total` minus `pending` and `locked`).

### Payment Information

A **Payment Information** object represents an external funding source or payout destination linked to a User, such as:

* An external bank account (via Plaid or micro-deposits/routing details)
* A credit or debit card
* An external blockchain wallet address

### Elements

**Elements** are pre-built, PCI- and PII-compliant UI components hosted by Fiant and rendered inside your application via an iframe. Elements handle sensitive user interactions such as KYC onboarding, adding a bank account, adding a card, or completing a checkout flow.

***

## Transactions

A **Transaction** represents any movement or conversion of value on the platform. There are **4** primary transaction types:

1. **Deposit:** Moves funds *into* a user's Fiant wallet from an external source (e.g., ACH pull from a linked bank account, card payment, wire transfer, or incoming on-chain crypto transfer).
2. **Withdrawal:** Moves funds *out* of a user's Fiant wallet to an external destination (e.g., ACH push to a linked bank account, wire transfer, or outgoing on-chain crypto transfer).
3. **Transfer:** Moves funds internally between two Fiant wallets (e.g., peer-to-peer transfer between users or moving funds to a platform fee wallet).
4. **Trade:** Converts one asset into another within a user's wallets (e.g., converting `USD` to `USDC` or `USDC` to `USD`).

***

## Fees & Pricing Structure

Fiant supports flexible fee collection so you can monetize transactions alongside underlying network or processing costs.

* `amount`: The base principal amount requested by or credited to the user.
* `feeRecipients`: An optional array of objects specifying platform fees to collect on a transaction, including the recipient wallet (`walletId`) and fee amount.
* `transactionTotal`: The total amount processed, accounting for the principal `amount` plus applicable fees.
