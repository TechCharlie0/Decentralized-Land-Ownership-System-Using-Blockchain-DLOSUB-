# Decentralized Land Ownership System Using Blockchain

## Overview
A full-stack decentralized application (dApp) for land ownership registration, transfer, and verification using blockchain technology. The system leverages smart contracts for immutable land records and a web interface for user interactions.

## Features
- **Land Registration**: Register land parcels with plot number, area, district, city, and state
- **Land Transfer**: Secure ownership transfer with approval workflow
- **Land Sale**: Mark land for sale and manage transfer requests
- **Land Verification**: Verify land ownership and details on-chain
- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Wallet Integration**: MetaMask/Web3 connectivity for blockchain interactions

## Technology Stack

### Frontend
- HTML5, CSS3, JavaScript
- Tailwind CSS for styling
- Web3.js for blockchain interaction
- MetaMask wallet integration

### Backend
- Node.js with Express.js
- MySQL for user authentication data
- JWT (JSON Web Tokens) for session management
- bcrypt for password hashing

### Blockchain
- Solidity smart contracts
- Truffle development framework
- Ganache for local development
- LandRegistry contract with:
  - Land registration
  - Ownership transfer
  - Sale management
  - Ownership history tracking

### Development Tools
- Truffle for contract compilation and testing
- Ganache for personal blockchain
- NPM package manager

## Prerequisites

### Node.js & npm
- Node.js (v14 or higher)
- npm (v6 or higher)

### Database
- MySQL server running with `dlosub` database

### Blockchain
- Ganache CLI or Truffle development network
- MetaMask browser extension

## Installation

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/dlosub.git
cd dlosub
```

### 2. Install NPM dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory:
```env
JWT_SECRET=your_strong_jwt_secret_key_here
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=dlosub
```

### 4. Setup MySQL database
```bash
mysql -u root -p
CREATE DATABASE dlosub;
EXIT;
```

### 5. Compile smart contracts
```bash
npm run compile
```

### 6. Migrate contracts to blockchain
```bash
npm run migrate
```

### 7. Start the development server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Usage

### User Authentication
1. Register or login using User ID and password
2. JWT token is stored in localStorage
3. Connect MetaMask wallet for blockchain features

### Land Operations
- **Register Land**: Navigate to register land section, fill in details, and submit
- **Put Land for Sale**: Select owned land and mark as available for purchase
- **Request Transfer**: Initiate ownership transfer (buyer or owner can request)
- **Approve Transfer**: Current owner approves or denies transfer requests
- **Verify Land**: Check land ownership and details on the blockchain

### Wallet Connection
1. Click "Connect Wallet" button
2. Approve MetaMask connection request
3. Your account address will be displayed in the UI

## API Endpoints

### Authentication
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/login` | POST | User login with ID and password |
| `/login/admin` | POST | Admin login with ID and password |

### Land Management
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/lands` | GET | Get all lands (public) |
| `/lands/owner/:address` | GET | Get lands by owner |

## Project Structure

```
dlosub/
├── contracts/          # Solidity smart contracts
├── migrations/         # Truffle migration scripts
├── src/               # Frontend source files
├── server.js          # Node.js backend application
├── truffle-config.js  # Truffle configuration
├── .env              # Environment variables (create this)
├── .gitignore        # Git ignore file
├── package.json       # Project dependencies
└── README.md         # This documentation
```

## Smart Contracts

### LandRegistry.sol
The core contract managing land ownership with the following functions:
- `registerLand()`: Register new land parcel
- `putLandForSale()`: Mark land as available for sale
- `requestTransfer()`: Initiate ownership transfer
- `approveTransfer()`: Owner approves transfer request
- `denyTransfer()`: Owner denies transfer request
- `verifyLand()`: Verify land details and ownership
- `getLandsByOwner()`: Get all lands owned by an address
- `getPastOwnershipDetails()`: Get ownership history

### Key Events
- `LandRegistered`: Emitted when land is successfully registered
- `LandForSale`: Emitted when land is marked for sale
- `TransferRequested`: Emitted when transfer request is initiated
- `LandTransferred`: Emitted when transfer is approved
- `TransferApproved`: Emitted after transfer approval
- `TransferDenied`: Emitted when transfer is denied

## Development

### Running Tests
```bash
npm test
```

Truffle tests are located in the `test/` directory and cover:
- Land registration and provenance
- Duplicate registration prevention
- Ownership enforcement
- Transfer request validation
- Title transfer with provenance tracking
- Denial of pending requests
- Land verification and enumeration

### Contract Compilation
```bash
npm run compile
```

### Migration
```bash
npm run migrate
# or with reset
npm run migrate -- --reset
```

## Deployment

### Local Development
```bash
npm run dev
# Starts both server (port 3000) and lite-server (port 3000)
```

### Production Build
```bash
npm run build
# or individually
npm run compile
npm run migrate
```

### Docker Deployment (optional)
```bash
docker build -t dlosub .
docker run -p 3000:3000 -e JWT_SECRET=your_secret dlosub
```

## Security Features
- bcrypt password hashing (10 salt rounds)
- JWT secrets via environment variables
- Helmet.js security headers
- Rate limiting on auth endpoints
- Input validation with express-validator
- CORS configuration for localhost development

## Contributing
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License
This project is licensed under the ISC License.

## Contact
- Email: support@dlosub.com
- Project: Decentralized Land Ownership System Using Blockchain