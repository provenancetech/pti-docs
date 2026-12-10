---
title: "Device & Risk data collection"
slug: "device"
hidden: false
updatedAt: "2026-12-09T19:43:52.000Z"
---
When you perform a server-to-server call to Fiant for an operation that must be risk-assessed, you need to use our SDK in the user facing App so it can collect device and network signals (IP address, device fingerprint, behavioral biometrics, etc.) used for fraud detection. This must be implemented for the following operations:

* User Onboarding or Assessment (only if not using our Elements)
* Deposits
* Withdrawals

#### 1. Initialize the SDK

**Option A — Provide your own sessionId** (useful when your app already has an identifier for the user's current flow):

```javascript
<script>
  window.fiantAsyncInit = async () => {
    Fiant.init({
      clientId: "CLIENT_ID",
      fiantDomain: "api.dev.fiant.io",
      sessionId: "my-session-id"
    });
    await PTI.waitForDeviceData();
  };
</script>
```

**Option B — Let the SDK generate one for you.** If you don't pass a sessionId, the SDK auto-generates a UUID. You can retrieve it at any time after init() with PTI.getSessionId():

```javascript
<script>
  window.fiantAsyncInit = async () => {
    Fiant.init({
      clientId: "CLIENT_ID",
      fiantDomain: "api.dev.fiant.io"
    });
    await PTI.waitForDeviceData();
  };
</script>

const sessionId = PTI.getSessionId();
```

#### 2. Use the sessionId when calling Fiant API

Once the flow is completed within your App, you will simply use the`sessionId`as the value of the header `x-pti-session-id`when your backend does one of the following API calls to complete the desired operation:

* [Create a Deposit](https://developers.platform.fiant.io/v1.0.209/reference/deposit)
* [Create a Withdrawal](https://developers.platform.fiant.io/v1.0.209/reference/withdrawal)
* [Create a User Assessment](https://developers.platform.fiant.io/v1.0.209/reference/startuserassessment)
