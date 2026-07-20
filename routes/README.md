# CompanyLens: Secure HubSpot CRM Integration Engine

CompanyLens is an enterprise-grade middleware microservice architected in Node.js and Express. It resolves data fragmentation across distributed corporate stacks by establishing high-throughput, bi-directional, and cryptographically secure data pipelines directly with the HubSpot CRM environment.

Instead of relying on brittle, low-rate third-party connectors, CompanyLens operates as a custom backend integration engine built for high-performance Revenue Operations (RevOps) frameworks.

## 🚀 Key Engineering Architectural Highlights

*   **Zero-Trust Webhook Security:** Intercepts real-time HubSpot property change events and dynamically validates origin authenticity using native cryptographic routines.
*   **Cryptographic Signature Verification:** Extracts the `X-HubSpot-Signature-v3` HTTP request header, recalculates the HMAC-SHA256 signature locally using the private Client Secret, and drops unverified payloads instantly to eliminate data spoofing.
*   **Strict Property Mapping & Normalization:** Sanitizes field constraints across platforms (e.g., dynamically handling the type translation onto HubSpot's native `annualrevenue` schema).
*   **Performance Diagnostics:** Built-in structured visual diagnostic logs for rapid scannability and live error boundary catching.

## 🛠️ Core Technology Stack

*   **Runtime Environment:** Node.js (V8 Engine)
*   **Web Framework:** Express.js
*   **Integration Layer:** Official `@hubspot/api-client`
*   **Security Infrastructure:** Node.js Native Crypto Engine (HMAC-SHA256)

## 📁 System Architecture Overview

```text
├── config/           # Environment and client initialization
├── routes/
│   ├── company.js    # Optimized RESTful endpoints (Search & Creation)
│   └── webhook.js    # Secure cryptographic event subscription receiver
├── services/
│   └── hubspot.js    # Isolated HubSpot SDK wrapper integrations
└── server.js         # Core application entryway and routing matrix

// Verification formula implemented in routes/webhook.js
const sourceString = HttpMethod + RequestURI + RequestBody + RequestTimestamp;
const localHash = crypto.createHmac('sha256', ClientSecret).update(sourceString).digest('base64');

if (localHash === IncomingSignature) {
    // Commit to target system architecture safely
}

