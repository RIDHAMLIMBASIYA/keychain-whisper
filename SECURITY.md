# Security Documentation

This document outlines the security model, trust assumptions, and limitations of the SecureMail encryption platform.

## 🔒 Security Model

### Trust Model

The SecureMail platform operates under the following trust assumptions:

1. **Client-Side Trust**: The user trusts their local device and browser environment
2. **Transport Security**: Communications between client and server are protected by TLS
3. **No Server Trust**: The server is assumed to be potentially compromised or untrusted
4. **Library Trust**: We trust established cryptographic libraries (libsodium/OpenSSL)
5. **Manual Key Verification**: Users are responsible for verifying key fingerprints out-of-band

### Threat Model

#### Protected Against:
- **Network Eavesdropping**: All messages encrypted end-to-end
- **Server Compromise**: Private keys never stored on server
- **Message Tampering**: Digital signatures ensure integrity
- **Man-in-the-Middle**: TLS protects transport, fingerprint verification detects key substitution
- **Passive Surveillance**: Strong encryption algorithms (RSA-2048+, Curve25519)

#### NOT Protected Against:
- **Client Device Compromise**: Malware on user's device can access private keys
- **Browser Vulnerabilities**: XSS or other browser exploits could expose data
- **Social Engineering**: Users tricked into accepting wrong keys
- **Quantum Computing**: Future quantum computers may break RSA (use Curve25519 for better quantum resistance)
- **Implementation Bugs**: Software bugs in cryptographic implementation
- **Side-Channel Attacks**: Timing attacks, power analysis (partially mitigated)

## 🔐 Cryptographic Details

### Supported Algorithms

#### RSA (Rivest-Shamir-Adleman)
- **Key Sizes**: 2048-bit (default), 4096-bit (high security)
- **Padding**: OAEP for encryption, PSS for signatures
- **Hash Function**: SHA-256
- **Security Level**: 112-bit (2048), 140-bit (4096)
- **Quantum Resistance**: None

#### Curve25519 (Elliptic Curve)
- **Curve**: Curve25519 (Montgomery curve)
- **Key Size**: 255-bit (32 bytes)
- **Security Level**: ~128-bit
- **Performance**: ~10x faster than RSA-2048
- **Quantum Resistance**: Better than RSA, but not quantum-safe

### Key Generation
- **Random Number Generation**: Uses system's cryptographically secure RNG
- **Entropy Sources**: `/dev/urandom` (Linux/macOS), `CryptGenRandom` (Windows)
- **Key Derivation**: Standard algorithms (PKCS#1 for RSA, RFC 7748 for Curve25519)

### Message Encryption
- **Hybrid Encryption**: Combines asymmetric and symmetric encryption
- **Session Keys**: AES-256-GCM for actual message encryption
- **Key Encapsulation**: Public key encrypts AES session key
- **Authentication**: AEAD (Authenticated Encryption with Associated Data)

### Digital Signatures
- **RSA Signatures**: PKCS#1 v2.1 PSS with SHA-256
- **Ed25519 Signatures**: EdDSA with Curve25519
- **Purpose**: Authenticity and integrity verification
- **Non-repudiation**: Mathematically proves message origin

## 🛡️ Implementation Security

### Memory Protection
- **Secure Allocation**: Use `sodium_malloc()` or similar for sensitive data
- **Memory Clearing**: Zero memory containing keys/plaintexts after use
- **Stack Protection**: Avoid storing keys in automatic variables
- **Core Dumps**: Disable core dumps for processes handling private keys

### Input Validation
- **PEM Format**: Strict parsing of key formats
- **Message Size**: Limits on message and attachment sizes
- **Algorithm Parameters**: Validate all cryptographic parameters
- **Encoding**: Proper UTF-8 and Base64 handling

### Error Handling
- **Information Leakage**: Avoid revealing sensitive info in error messages
- **Timing Attacks**: Use constant-time operations where possible
- **Exception Safety**: Ensure cleanup on exceptions
- **Fail Secure**: Default to secure state on errors

### Transport Security
- **TLS 1.3**: Minimum required version for HTTPS
- **Certificate Validation**: Proper certificate chain verification
- **HSTS**: HTTP Strict Transport Security headers
- **Certificate Pinning**: Recommended for production deployments

## 🔧 Operational Security

### Key Management Best Practices

#### Private Key Security
- **Local Storage Only**: Never transmit private keys to server
- **Encryption at Rest**: Encrypt private keys with user passphrase
- **Secure Generation**: Generate keys on trusted devices only
- **Backup Strategy**: Secure offline backup of private keys
- **Revocation**: Have plan for key compromise scenarios

#### Public Key Distribution
- **Fingerprint Verification**: Always verify fingerprints out-of-band
- **Key Servers**: Consider using keyservers with proper verification
- **QR Codes**: Convenient for in-person key exchange
- **Email Distribution**: Sign public keys with existing keys

#### Passphrase Security
- **Strength Requirements**: Minimum 12 characters, mixed case, numbers, symbols
- **Storage**: Never store passphrases in plain text
- **Derivation**: Use PBKDF2, Argon2, or scrypt for key derivation
- **Brute Force Protection**: Rate limiting on passphrase attempts

### Deployment Security

#### Server Configuration
- **Principle of Least Privilege**: Run server with minimal permissions
- **Network Segmentation**: Isolate crypto server from other services
- **Monitoring**: Log all cryptographic operations for audit
- **Updates**: Keep libraries and OS updated

#### Client Security
- **Browser Security**: Keep browsers updated
- **HTTPS Everywhere**: Never run over plain HTTP
- **Content Security Policy**: Implement strict CSP headers
- **Subresource Integrity**: Verify integrity of loaded resources

## ⚠️ Known Limitations

### Cryptographic Limitations

1. **Quantum Computing**: Current algorithms vulnerable to quantum attacks
   - **Mitigation**: Monitor post-quantum cryptography standards
   - **Timeline**: NIST PQC standards expected by 2024-2025

2. **Forward Secrecy**: Static key pairs don't provide forward secrecy
   - **Mitigation**: Regular key rotation, ephemeral key exchange

3. **Metadata Protection**: Message metadata (sender, recipient, timing) not hidden
   - **Mitigation**: Use Tor or similar anonymity networks

### Implementation Limitations

1. **Browser Environment**: Limited secure storage options in browsers
   - **Risk**: Private keys in local storage vulnerable to XSS
   - **Mitigation**: Use secure browser storage APIs when available

2. **JavaScript Crypto**: Browser crypto APIs have varying security levels
   - **Risk**: Side-channel attacks, timing variations
   - **Mitigation**: Use WebAssembly for critical operations

3. **Memory Protection**: Limited memory protection in web browsers
   - **Risk**: Keys may persist in memory dumps
   - **Mitigation**: Clear sensitive variables, use shorter key lifetimes

### Operational Limitations

1. **Key Distribution**: No built-in secure key distribution mechanism
   - **Risk**: Man-in-the-middle during initial key exchange
   - **Mitigation**: Manual fingerprint verification required

2. **Revocation**: No automatic key revocation system
   - **Risk**: Compromised keys remain trusted
   - **Mitigation**: Manual revocation notifications

3. **Scalability**: Manual key management doesn't scale to large organizations
   - **Risk**: Poor usability leading to security bypasses
   - **Mitigation**: Consider PKI integration for enterprise use

## 🚨 Incident Response

### Suspected Key Compromise

1. **Immediate Actions**:
   - Stop using compromised key pair immediately
   - Generate new key pair on secure device
   - Notify all contacts about key change

2. **Investigation**:
   - Review audit logs for suspicious activity
   - Check for unauthorized message access
   - Analyze potential attack vectors

3. **Recovery**:
   - Securely destroy compromised keys
   - Update public key with all contacts
   - Review and strengthen security practices

### Data Breach

1. **Assessment**:
   - Determine scope of breach (encrypted data vs. keys)
   - Identify affected users and messages
   - Document incident timeline

2. **Notification**:
   - Notify affected users promptly
   - Provide guidance on protective actions
   - Report to authorities if required

3. **Recovery**:
   - Patch identified vulnerabilities
   - Improve monitoring and detection
   - Update security procedures

## 📋 Security Checklist

### Pre-Deployment
- [ ] Security code review completed
- [ ] Penetration testing performed
- [ ] Cryptographic algorithms reviewed
- [ ] Secure deployment configuration verified
- [ ] Incident response plan documented

### Regular Operations
- [ ] Security patches applied promptly
- [ ] Audit logs reviewed regularly
- [ ] User education on security practices
- [ ] Key rotation policies enforced
- [ ] Backup and recovery procedures tested

### User Responsibilities
- [ ] Verify key fingerprints out-of-band
- [ ] Use strong passphrases for private keys
- [ ] Keep devices and browsers updated
- [ ] Report suspicious activity immediately
- [ ] Backup private keys securely

## 📚 References

- [RFC 3447](https://tools.ietf.org/html/rfc3447) - PKCS #1: RSA Cryptography Specifications
- [RFC 7748](https://tools.ietf.org/html/rfc7748) - Elliptic Curves for Security
- [RFC 8032](https://tools.ietf.org/html/rfc8032) - EdDSA Digital Signature Algorithms
- [NIST SP 800-57](https://csrc.nist.gov/publications/detail/sp/800-57-part-1/rev-5/final) - Key Management Guidelines
- [OWASP Cryptographic Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)

---

**⚠️ Security Notice**: This documentation is provided for educational purposes. For production systems, conduct thorough security audits and consider consulting cryptographic experts.