# SecureMail - End-to-End Encryption Platform

A comprehensive email encryption web application with a React/TypeScript frontend and specifications for a C/C++ cryptographic backend. This project demonstrates modern secure communication practices with support for RSA and ECC (Curve25519) encryption algorithms.

## 🚀 Features

### Frontend (React/TypeScript)
- **Responsive Design**: Clean, modern interface that works on desktop and mobile
- **Key Management**: Generate, import, export RSA (2048/4096-bit) and Curve25519 keys
- **Message Composer**: Compose encrypted messages with multiple recipients
- **Secure Inbox**: View and decrypt received messages with signature verification
- **Contact Management**: Manage public keys for secure communication
- **QR Code Sharing**: Export public keys as QR codes for easy sharing
- **Audit Logging**: Track all encryption, decryption, and key operations
- **Security Indicators**: Clear visual feedback for encryption status and signature verification
- **Dark/Light Themes**: User preference with persistent storage
- **File Encryption**: Drag-and-drop support for encrypting attachments

### Backend Requirements (C/C++)
- **REST API Endpoints**: JSON-based API for all cryptographic operations
- **Multiple Algorithms**: RSA (2048/4096-bit) and Curve25519 (ECC) support
- **Secure Implementation**: Uses established libraries (libsodium/OpenSSL)
- **Key Operations**: Generation, import/export in PEM format
- **Message Operations**: Encryption, decryption, signing, verification
- **AEAD Support**: Authenticated encryption where possible
- **No Server-side Storage**: Private keys never stored on the server

## 🛠 Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for responsive styling
- **Shadcn/ui** for consistent UI components
- **Lucide React** for beautiful icons
- **React Query** for API state management
- **React Router** for navigation

### Recommended Backend Libraries
- **libsodium** (recommended) or **OpenSSL** for cryptographic operations
- **cpp-httplib** or similar for REST API server
- **nlohmann/json** for JSON handling
- **spdlog** for logging

## 🏗 Architecture

The application follows a client-server architecture where:

1. **Frontend** handles UI/UX, user interactions, and basic validation
2. **Backend** performs all cryptographic operations securely
3. **No sensitive data** is stored server-side (keys, plaintexts)
4. **Stateless design** for better security and scalability

## 🔧 Development Setup

### Frontend Development

```bash
# Clone the repository
git clone <repository-url>
cd securemailapp

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Backend Development (C++)

The backend needs to be implemented separately. See `BACKEND_API.md` for detailed API specifications.

**Required Dependencies:**
```bash
# Ubuntu/Debian
sudo apt-get install libsodium-dev libcurl4-openssl-dev nlohmann-json3-dev

# macOS
brew install libsodium curl nlohmann-json

# Windows (vcpkg)
vcpkg install libsodium curl nlohmann-json
```

**Build Example:**
```bash
mkdir build && cd build
cmake ..
make -j$(nproc)
./securemailbackend --port 3000
```

## 📡 API Endpoints

The frontend expects these REST endpoints from the C++ backend:

### Key Management
- `POST /api/keys/generate` - Generate new key pair
- `POST /api/keys/import` - Import PEM key
- `GET /api/keys/{id}/export` - Export key in PEM format

### Cryptographic Operations  
- `POST /api/encrypt` - Encrypt message for recipients
- `POST /api/decrypt` - Decrypt received message
- `POST /api/sign` - Create digital signature
- `POST /api/verify` - Verify digital signature

### Utilities
- `POST /api/fingerprint` - Calculate key fingerprint
- `GET /api/algorithms` - List supported algorithms

See `BACKEND_API.md` for complete API specification with request/response examples.

## 🔒 Security Features

### Cryptographic Algorithms
- **RSA**: 2048-bit (default) and 4096-bit support
- **ECC**: Curve25519 for modern, fast operations
- **Signatures**: PKCS#1 PSS for RSA, Ed25519 for Curve25519
- **Hashing**: SHA-256 for fingerprints and signatures

### Security Practices
- **No server-side key storage**: All private keys remain client-side
- **Secure key generation**: Uses cryptographically secure random number generators
- **Memory protection**: Sensitive data cleared after use
- **Transport security**: HTTPS/TLS for all communications
- **Input validation**: Comprehensive validation on both client and server

### Trust Model
- **End-to-End Encryption**: Messages encrypted with recipient's public key
- **Digital Signatures**: Verify sender authenticity and message integrity
- **Fingerprint Verification**: Manual verification of key fingerprints
- **No Key Servers**: Direct key exchange for maximum control

## 🧪 Testing

### Frontend Testing
```bash
# Run unit tests
npm test

# Run E2E tests
npm run test:e2e

# Run linting
npm run lint
```

### Backend Testing
The C++ backend should include:
- Unit tests for all cryptographic functions
- Integration tests for API endpoints
- Test vectors for algorithm compatibility
- Memory leak detection (valgrind)

## 📦 Deployment

### Frontend Deployment
The frontend is a static React application that can be deployed to:
- **CDN/Static Hosting**: Vercel, Netlify, Cloudflare Pages
- **Web Servers**: Nginx, Apache
- **Cloud Storage**: AWS S3, Google Cloud Storage

### Backend Deployment
The C++ backend can be deployed as:
- **Standalone Server**: Direct executable with built-in HTTP server
- **Docker Container**: Containerized for easy deployment
- **Reverse Proxy**: Behind Nginx/Apache for HTTPS termination
- **Cloud Services**: AWS EC2, Google Cloud, DigitalOcean

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/amazing-feature`
3. **Commit** your changes: `git commit -m 'Add amazing feature'`
4. **Push** to the branch: `git push origin feature/amazing-feature`
5. **Open** a Pull Request

### Development Guidelines
- Follow TypeScript best practices for frontend
- Use modern C++ (C++17 or newer) for backend
- Write comprehensive tests for all features
- Document all public APIs and functions
- Follow security best practices

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Related Documentation

- [Backend API Specification](BACKEND_API.md) - Complete REST API reference
- [Security Documentation](SECURITY.md) - Security model and considerations
- [Deployment Guide](DEPLOYMENT.md) - Production deployment instructions
- [Contributing Guidelines](CONTRIBUTING.md) - Development workflow and standards

## ⚠️ Important Notes

### Development Status
This repository contains a **complete frontend implementation** and **detailed backend specifications**. The C++ backend needs to be implemented separately following the provided API documentation.

### Security Disclaimer
This is a demonstration project. For production use:
- Conduct thorough security audits
- Implement proper key management practices  
- Use hardware security modules (HSMs) for high-value applications
- Follow industry best practices for cryptographic implementations

### Browser Compatibility
- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Features Used**: Web Crypto API, ES2020, CSS Grid, Flexbox
- **Mobile Support**: iOS Safari 14+, Chrome Mobile 90+

---

**Built with ❤️ for secure communications**