# Backend API Specification

This document defines the REST API that the C++ backend must implement to work with the SecureMail frontend.

## Base URL
All API endpoints are relative to the base URL: `http://localhost:3000/api`

## Authentication
Currently no authentication is required as this is a demonstration. In production, implement appropriate authentication mechanisms.

## Error Handling
All endpoints should return appropriate HTTP status codes and error messages in JSON format:

```json
{
  "error": "Error message description",
  "code": "ERROR_CODE",
  "details": "Additional error details if available"
}
```

Common HTTP status codes:
- `200` - Success
- `400` - Bad Request (invalid input)
- `500` - Internal Server Error
- `501` - Not Implemented

---

## Key Management Endpoints

### Generate Key Pair

**POST** `/api/keys/generate`

Generate a new cryptographic key pair.

**Request Body:**
```json
{
  "algorithm": "RSA-2048" | "RSA-4096" | "Curve25519",
  "name": "My Key Name"
}
```

**Response:**
```json
{
  "success": true,
  "keyId": "unique-key-identifier",
  "publicKey": "-----BEGIN PUBLIC KEY-----\n...",
  "privateKey": "-----BEGIN PRIVATE KEY-----\n...",
  "fingerprint": "SHA256:abc123def456...",
  "algorithm": "RSA-2048",
  "created": "2024-03-10T10:30:00Z"
}
```

### Import Key

**POST** `/api/keys/import`

Import an existing PEM-formatted key.

**Request Body:**
```json
{
  "keyData": "-----BEGIN PUBLIC KEY-----\n...",
  "name": "Imported Key Name",
  "type": "public" | "private"
}
```

**Response:**
```json
{
  "success": true,
  "keyId": "unique-key-identifier",
  "fingerprint": "SHA256:abc123def456...",
  "algorithm": "RSA-2048",
  "imported": "2024-03-10T10:30:00Z"
}
```

### Export Key

**GET** `/api/keys/{keyId}/export?format=pem&type=public`

Export a key in the specified format.

**Query Parameters:**
- `format`: `pem` (currently only PEM supported)
- `type`: `public` or `private`

**Response:**
```json
{
  "success": true,
  "keyData": "-----BEGIN PUBLIC KEY-----\n...",
  "fingerprint": "SHA256:abc123def456...",
  "algorithm": "RSA-2048"
}
```

---

## Cryptographic Operations

### Encrypt Message

**POST** `/api/encrypt`

Encrypt a message for one or more recipients.

**Request Body:**
```json
{
  "message": "Plain text message to encrypt",
  "recipients": [
    {
      "publicKey": "-----BEGIN PUBLIC KEY-----\n...",
      "fingerprint": "SHA256:recipient1fingerprint..."
    },
    {
      "publicKey": "-----BEGIN PUBLIC KEY-----\n...",
      "fingerprint": "SHA256:recipient2fingerprint..."
    }
  ],
  "sign": true,
  "signingKey": "-----BEGIN PRIVATE KEY-----\n..." // if signing
}
```

**Response:**
```json
{
  "success": true,
  "encryptedMessage": "-----BEGIN PGP MESSAGE-----\n...",
  "signature": "-----BEGIN PGP SIGNATURE-----\n...", // if signed
  "recipients": [
    {
      "fingerprint": "SHA256:recipient1fingerprint...",
      "algorithm": "RSA-2048"
    }
  ],
  "encrypted": "2024-03-10T10:30:00Z"
}
```

### Decrypt Message

**POST** `/api/decrypt`

Decrypt a received message.

**Request Body:**
```json
{
  "encryptedMessage": "-----BEGIN PGP MESSAGE-----\n...",
  "privateKey": "-----BEGIN PRIVATE KEY-----\n...",
  "passphrase": "optional-private-key-passphrase"
}
```

**Response:**
```json
{
  "success": true,
  "decryptedMessage": "Decrypted plain text message",
  "senderFingerprint": "SHA256:senderfingerprint...",
  "decrypted": "2024-03-10T10:30:00Z"
}
```

### Sign Message

**POST** `/api/sign`

Create a digital signature for a message.

**Request Body:**
```json
{
  "message": "Message content to sign",
  "privateKey": "-----BEGIN PRIVATE KEY-----\n...",
  "passphrase": "optional-private-key-passphrase",
  "detached": true // true for detached signature, false for clearsign
}
```

**Response:**
```json
{
  "success": true,
  "signature": "-----BEGIN PGP SIGNATURE-----\n...",
  "fingerprint": "SHA256:signerfingerprint...",
  "algorithm": "RSA-2048",
  "signed": "2024-03-10T10:30:00Z"
}
```

### Verify Signature

**POST** `/api/verify`

Verify a digital signature.

**Request Body:**
```json
{
  "message": "Original message content",
  "signature": "-----BEGIN PGP SIGNATURE-----\n...",
  "publicKey": "-----BEGIN PUBLIC KEY-----\n..."
}
```

**Response:**
```json
{
  "success": true,
  "valid": true,
  "fingerprint": "SHA256:signerfingerprint...",
  "algorithm": "RSA-2048",
  "verified": "2024-03-10T10:30:00Z"
}
```

---

## Utility Endpoints

### Calculate Fingerprint

**POST** `/api/fingerprint`

Calculate the fingerprint of a public key.

**Request Body:**
```json
{
  "publicKey": "-----BEGIN PUBLIC KEY-----\n..."
}
```

**Response:**
```json
{
  "success": true,
  "fingerprint": "SHA256:abc123def456...",
  "algorithm": "RSA-2048"
}
```

### List Supported Algorithms

**GET** `/api/algorithms`

Get list of supported cryptographic algorithms.

**Response:**
```json
{
  "success": true,
  "algorithms": [
    {
      "name": "RSA-2048",
      "type": "RSA",
      "keySize": 2048,
      "recommended": true
    },
    {
      "name": "RSA-4096", 
      "type": "RSA",
      "keySize": 4096,
      "recommended": false
    },
    {
      "name": "Curve25519",
      "type": "ECC", 
      "curve": "Curve25519",
      "recommended": true
    }
  ]
}
```

---

## Implementation Guidelines

### Security Requirements

1. **Input Validation**: Validate all inputs thoroughly
2. **Memory Safety**: Use secure memory allocation/deallocation
3. **Error Handling**: Don't leak sensitive information in errors
4. **Timing Attacks**: Use constant-time operations where possible
5. **Random Generation**: Use cryptographically secure RNG

### Library Recommendations

#### libsodium (Recommended)
```cpp
#include <sodium.h>

// Initialize libsodium
if (sodium_init() < 0) {
    // panic! the library couldn't be initialized
}

// Example key generation
unsigned char pk[crypto_box_PUBLICKEYBYTES];
unsigned char sk[crypto_box_SECRETKEYBYTES];
crypto_box_keypair(pk, sk);
```

#### OpenSSL Alternative
```cpp
#include <openssl/rsa.h>
#include <openssl/pem.h>
#include <openssl/evp.h>

// Example RSA key generation
EVP_PKEY* generateRSAKey(int keySize) {
    EVP_PKEY_CTX* ctx = EVP_PKEY_CTX_new_id(EVP_PKEY_RSA, NULL);
    EVP_PKEY* pkey = NULL;
    
    if (EVP_PKEY_keygen_init(ctx) <= 0) return NULL;
    if (EVP_PKEY_CTX_set_rsa_keygen_bits(ctx, keySize) <= 0) return NULL;
    if (EVP_PKEY_keygen(ctx, &pkey) <= 0) return NULL;
    
    EVP_PKEY_CTX_free(ctx);
    return pkey;
}
```

### HTTP Server Implementation

#### Using cpp-httplib
```cpp
#include <httplib.h>
#include <nlohmann/json.hpp>

using json = nlohmann::json;

int main() {
    httplib::Server server;
    
    server.Post("/api/keys/generate", [](const httplib::Request& req, httplib::Response& res) {
        try {
            auto body = json::parse(req.body);
            std::string algorithm = body["algorithm"];
            
            // Generate key pair based on algorithm
            auto result = generateKeyPair(algorithm);
            
            json response = {
                {"success", true},
                {"keyId", result.id},
                {"publicKey", result.publicPEM},
                {"privateKey", result.privatePEM},
                {"fingerprint", result.fingerprint},
                {"algorithm", algorithm}
            };
            
            res.set_content(response.dump(), "application/json");
        } catch (const std::exception& e) {
            json error = {{"error", e.what()}, {"code", "GENERATION_FAILED"}};
            res.status = 500;
            res.set_content(error.dump(), "application/json");
        }
    });
    
    server.listen("0.0.0.0", 3000);
    return 0;
}
```

### Build Configuration

#### CMakeLists.txt Example
```cmake
cmake_minimum_required(VERSION 3.15)
project(SecureMailBackend)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

find_package(PkgConfig REQUIRED)
pkg_check_modules(LIBSODIUM REQUIRED libsodium)

find_package(nlohmann_json 3.2.0 REQUIRED)

add_executable(securemailbackend
    src/main.cpp
    src/crypto.cpp
    src/api.cpp
)

target_link_libraries(securemailbackend 
    ${LIBSODIUM_LIBRARIES}
    nlohmann_json::nlohmann_json
    pthread
)

target_include_directories(securemailbackend PRIVATE ${LIBSODIUM_INCLUDE_DIRS})
target_compile_options(securemailbackend PRIVATE ${LIBSODIUM_CFLAGS_OTHER})
```

### Testing Endpoints

Use curl to test the API:

```bash
# Generate RSA key pair
curl -X POST http://localhost:3000/api/keys/generate \
  -H "Content-Type: application/json" \
  -d '{"algorithm":"RSA-2048","name":"Test Key"}'

# Encrypt a message
curl -X POST http://localhost:3000/api/encrypt \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello World",
    "recipients": [{
      "publicKey": "-----BEGIN PUBLIC KEY-----\n...",
      "fingerprint": "SHA256:..."
    }]
  }'
```

---

## CORS Configuration

For development, enable CORS in your HTTP server:

```cpp
server.set_default_headers({
    {"Access-Control-Allow-Origin", "*"},
    {"Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS"},
    {"Access-Control-Allow-Headers", "Content-Type, Authorization"}
});

server.Options(".*", [](const httplib::Request&, httplib::Response& res) {
    return;
});
```

For production, restrict CORS to your specific domain:
```cpp
{"Access-Control-Allow-Origin", "https://yourdomain.com"}
```