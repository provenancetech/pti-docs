---
title: "Access & Keys"
slug: "keys"
excerpt: "This page details the steps to follow to get access to the Fiant platform."
hidden: false
createdAt: "Fri Dec 13 2024 14:10:24 GMT+0000 (Coordinated Universal Time)"
updatedAt: "2026-12-02T20:16:23.000Z"
---
All server-to-server requests to the Fiant REST API must be cryptographically signed using an asymmetric keypair in **JSON Web Key (JWK)** format.

***

## 1. Requesting Sandbox & Production Access

To begin integrating with Fiant:

1. Generate an RSA JWK keypair locally (see instructions below).
2. Share **only your Public JWK** (along with your desired webhook URLs and static egress IP addresses, if applicable) with your Fiant Solutions Engineer or onboarding contact.
3. Fiant will register your public key and provision your **`CLIENT_ID`**: your unique tenant identifier, passed in the `x-pti-client-id` request header.

The Fiant public key used to verify signatures on incoming Fiant webhooks is not provisioned per client: there is one per environment, published in our guides (see section 3 below).

> **Security Warning:** Never share your **Private JWK** with Fiant, commit it to source control, or expose it in client-side code. Store it in a secure secrets manager (such as AWS Secrets Manager, Google Cloud Secret Manager, or HashiCorp Vault).

***

## 2. Generating a JWK Keypair

Fiant provides an official helper script in our `pti-docs` repository to generate compatible public/private JWK files.

### Using the Fiant Keygen Script

1. Clone the Fiant docs repository and install the script's dependencies:
   ```bash
   git clone https://github.com/provenancetech/pti-docs.git
   cd pti-docs/utils
   pip install -r requirements.txt
   ```
2. Run the `keygen.py` utility to output your keypair, replacing `${CLIENT_NAME}` with the name of your company:
   ```bash
   python3 keygen.py ${CLIENT_NAME}
   ```
3. This generates the following files:
   * `${CLIENT_NAME}_public_key.jwk` — Send this file to Fiant during onboarding.
   * `${CLIENT_NAME}_private_key.jwk` — Keep this file secure on your backend server to sign API requests.
   * `${CLIENT_NAME}_thumbprint.txt` — The thumbprint of your public key, used as the key ID (`kid`) of your signatures.

***

## 3. Verifying Webhooks with Fiant's Public Key

When Fiant sends webhook events to your server, each request includes a cryptographic signature header so you can verify authenticity and payload integrity. Download the environment-specific Fiant public key from the [**Public Keys**](https://developers.platform.fiant.io/v1.0.209/docs/public-keys) page, in the Webhooks section of the guides.

<br />
