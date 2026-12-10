---
title: "Manually Signing a request"
slug: "signed-requests"
excerpt: ""
hidden: false
createdAt: "Fri Dec 13 2024 14:10:24 GMT+0000 (Coordinated Universal Time)"
updatedAt: "2026-12-02T20:26:32.000Z"
---
If you are not using one of Fiant's official Backend SDKs, you must sign every server-to-server API request manually using **JSON Web Signatures (JWS)** in compact form, with the payload included in the signature (not detached).

***

### Making signed requests

Once you have your private key and your client ID and private key on hand, you can make requests to the Fiant Core API.

To make a signed request to the Fiant Core API, you must include at least the three following headers:

* `x-pti-client-id` with the value set to your client ID
* `x-pti-signature` with the value set to the compact form of a JSON Web Signature (JWS)
* `Date` with the value set to the current date in HTTP format (for example `Wed, 15 Apr 2020 16:35:50 GMT`). It must be the same date as the one in the signed payload

The payload to sign must observe the following structure:

```
${HTTP-Verb of request}
${SHA256 of request body}
${Content Type}
date:${Current Date}
x-pti-client-id:${Your client ID}
${Endpoint URL of the request}
```

Note that the carriage returns `\n` in the payload must be present

Your private key is used to sign the Payload; the result of this is a JWS structure. The compact form of this structure is used as the `x-pti-signature` header content.

For example, for a POST request to `/v1/users` with a body of `{"name": "Jane Doe", "id": "my_internal_id-12345678"}`, the content of the payload to sign would be:

```
POST
D1075298B5D972183A026A65BD60BAC8554E192E9B4C9A75AC7B23FEEE911CB9
content-type:application/json
date:Wed, 15 Apr 2020 16:35:50 GMT
x-pti-client-id:00000000-0000-0000-0000-000000000000
/v1/users
```

Once signed using JWS (compact form), you get:

```
eyJhbGciOiJSUzUxMiIsImNpZCI6IjAwMDAwMDAwLTAwMDAtMDAwMC0wMDAwLTAwMDAwMDAwMDAwMCIsImtpZCI6IklqVUJPd3ZWOFVnZmhvVGd0M3hNbExiTGcxRkFMNFI3VjZHTU9Fa0t2aEUifQ.UE9TVApEMTA3NTI5OEI1RDk3MjE4M0EwMjZBNjVCRDYwQkFDODU1NEUxOTJFOUI0QzlBNzVBQzdCMjNGRUVFOTExQ0I5CmNvbnRlbnQtdHlwZTphcHBsaWNhdGlvbi9qc29uCmRhdGU6V2VkLCAxNSBBcHIgMjAyMCAxNjozNTo1MCBHTVQKeC1wdGktY2xpZW50LWlkOjAwMDAwMDAwLTAwMDAtMDAwMC0wMDAwLTAwMDAwMDAwMDAwMAovdjEvdXNlcnM.LdAOzQFrr0kCFDi1mH9UfY79uLzQOeJ0_RaZtxWx0dtpEIWrXBB01cEsMvdX1J9MYTekB_JxuJ4Sqz7H_BQDFNZXVn1YyAAWQfbTKO9g47D4jtSnpTtP384wfAI5Eeic9U6qcswAlk0NE39PZ8qnTUj52dkK_AjIbKZyVzxLrWbAJwDEH8h2i7_L1wwCkVUtWaS4EvaoZcNgdZwu5NOt7xmAFs1FS3jMz3GJ-AMqcW_pHwRHnfo7386dUq8r1US5YUYyC9GDxTnSDG7KVduZGNuY81GuvWtXWXRVgvfBOmTnxIXrFceF4Y1k3wq4KoJJ8Q9ccztsTQVltIg2vSZKKOqFfEKJxPWworM5ZV9ME2kbcG939F6Mf8fhbf5pvUaN3KFyvDy8DojqHLsn2zESlgx_xG1Gk6ipVyXRe3OXmRKcubAeamEmSGIqeu6GQeKKu1JFU0KSLiAka81Pylfzal6JAr6mZztLqZY1-zxewWHmfrrjeoxCj2F8g3OE-AuZCxwC-gv7HvmMc-9U8x_0fytcDFStZ3A4IZZnkR5LcFxks7yUv_M_R4f9ojceJoIkEc89hV6BZYEhwpg4vH6Jik9MA9CIOp8eJZkwraHxVjuMBNDKDSzY3_0tb5dc2boJm8YlKfHftJra1wx7OnPouKdniS-5u6dTh6s38XWH9pI
```

You would then include the JWS as your Signature in the `x-pti-signature` http header of your request. You also need to include a `x-pti-client-id` http header containing your PTI Client ID, and a `Date` http header containing the same date as the signed payload.

The payload to sign for a GET request to `/v1/users/00000000-0000-0000-0000-000000000000` would look like:

```
GET


date:Wed, 15 Apr 2020 16:35:50 GMT
x-pti-client-id:00000000-0000-0000-0000-000000000000
/v1/users/00000000-0000-0000-0000-000000000000
```

Note that for a GET request, `${SHA256 of request body}` and `${Content Type}` are empty, but the `\n` following them are still included.

You must include `${SHA256 of request body}` and `${Content Type}` for POST, PATCH and PUT requests.

#### Helper tool to make signed requests

You can use the [signed\_request\_maker.py](https://github.com/provenancetech/pti-docs/blob/master/utils/signed_request_maker.py) utility to make signed requests to the Fiant Core API. It's useful as a testing and learning tool for signed requests.

For example:

```shell
python signed_request_maker.py --client-id "00000000-0000-0000-0000-000000000000" --http-method 'POST' --data '{"name": "Jane Doe", "id": "my_internal_id-12345678"}' -k private_key.jwk --url https://api.staging.fiant.io/v1/users
```
