---
title: "Wallets"
slug: "wallets-1"
excerpt: ""
hidden: false
createdAt: "Fri Dec 13 2024 14:10:24 GMT+0000 (Coordinated Universal Time)"
updatedAt: "2026-12-04T20:35:58.000Z"
---
A **Wallet** is a ledger account belonging to a User that holds a balance for a specific fiat currency (such as `USD`) or digital asset on a specific blockchain network (such as `USDC` on Ethereum, Polygon, or Solana).

***

## Wallet Balances

Every wallet response includes four balance properties so your UI can accurately display spendable funds versus funds in transit:

* **`total`**: The total ledger balance in the wallet (`available` + `pending` + `locked` + `staked`).
* **`pending`**: Incoming funds currently in settlement (for example, an ACH deposit in `CLEARING_FUNDS` status) that are not yet cleared for use.
* **`locked`**: Funds reserved for an active outgoing transaction (such as a pending ACH withdrawal or an in-progress trade).
* **`staked`**: The balance of a Proof-of-Stake (PoS) asset (such as Solana `SOL`) that is currently staked and generating rewards. Staked funds cannot be traded, transferred, or withdrawn until unstaked.
* **`available`**: Funds immediately available to trade, transfer, or withdraw. Calculated as `total` minus `pending`, `locked`, and `staked`.

### Example Wallet Object

```json
{
    "type": "WALLET",
    "id": "e7e008ef-a0b7-4ba9-ae99-5b061baade07",
    "currency": "SOL",
    "label": "SOL Wallet",
    "availableBalance": 0.05,
    "lockedBalance": 0.35,
    "pendingBalance": 0,
    "stakedBalance": 0,
    "totalBalance": 0.4,
    "createDateTime": "2026-10-21T21:02:32.746+0000",
    "network": "solana"
}
```

***

## Managing Wallets

* **Create a Wallet:** Provision a wallet for a user using `POST /v1/users/{userId}/wallets`, specifying the `currency` and `network`.
* **Retrieve Balances:** Fetch all wallets and real-time balances for a user using `GET /v1/users/{userId}/wallets`.
* **Multi-Asset Support:** A single user can hold multiple wallets simultaneously (e.g., one `USD` wallet and one `USDC` wallet). Both source and destination wallets must exist before executing a `TRADE` transaction.
