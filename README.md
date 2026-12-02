# DLOSUB — Decentralized Land Ownership System Using Blockchain

> A research prototype for transparent, tamper-evident land parcel registration, ownership verification, and transfer workflow automation on Ethereum.

[![Solidity](https://img.shields.io/badge/Solidity-0.8.12-363636?logo=solidity)](contracts/LandRegistry.sol)
[![Truffle](https://img.shields.io/badge/Truffle-5.x-5E464D?logo=truffle)](truffle-config.js)
[![Ganache](https://img.shields.io/badge/Ganache-local%20EVM-E4A663)](https://archive.trufflesuite.com/ganache/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)](server.js)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](package.json)

DLOSUB investigates how a permissioned or public EVM ledger can reduce fraud, opacity, and manual verification friction in land administration systems. The project combines a Solidity smart contract, a Web3-enabled browser client, an admin dashboard, and a lightweight Express/MySQL authentication layer into a working end-to-end prototype.

---

## Why This Project Matters

Land administration systems in many jurisdictions, including Nepal, face recurring challenges: fragmented records, slow manual verification, weak auditability, and vulnerability to forgery or insider manipulation. DLOSUB explores a pragmatic hybrid architecture where:

- **Ownership state is anchored on-chain** for integrity and provenance.
- **Transactional workflows are automated by smart contracts** to reduce discretionary handling.
- **Off-chain services handle user/admin sessions** where full decentralization is not yet required.
- **Audit trails remain inspectable** through emitted events and on-chain ownership history.

This repository is positioned as a **research prototype and funding-ready foundation**: it demonstrates core feasibility, exposes real implementation gaps, and defines a clear path toward deployment-grade research.

---

## Research Positioning

| Dimension | Current Prototype | Research Opportunity |
|---|---|---|
| Record integrity | On-chain parcel registry, duplicate prevention by parcel hash | Formal verification, Merkleized document commitments, zk-attested updates |
| Ownership transfer | Owner-initiated sale, buyer request, owner approve/deny | Multi-party escrow, notary/government co-signing, dispute resolution |
| Identity & access | Wallet address + off-chain user/admin login | DID/VC, role-based on-chain ACL, Sybil-resistant identity binding |
| Privacy | Public on-chain parcel metadata | ZK proofs for selective disclosure, encrypted off-chain records, private rollups |
| Storage | Metadata/state on-chain; auth data in MySQL | IPFS/Filecoin content addressing for deeds, verifiable document hashes |
| Evaluation | Functional Truffle tests on local Ganache | Security audit, gas/latency benchmarking, usability study, threat modeling |

---

## Implemented Prototype Capabilities

### On-Chain (Solidity / Ethereum)

Implemented in [`contracts/LandRegistry.sol`](contracts/LandRegistry.sol):

- **Parcel registration** with duplicate prevention using `keccak256(plotNumber, district, state)`.
- **Ownership indexing** (`ownerLands`) and full **ownership provenance history** (`landOwnershipHistory`).
- **Sale lifecycle**: `putLandForSale` → `requestTransfer` → `approveTransfer` / `denyTransfer`.
- **Verification and query views**: `verifyLand`, `getLandsByOwner`, `getPendingTransferRequests`, `getAllPendingTransferRequests`, `getAllLands`, `getPastOwnershipDetails`.
- **Event emission** for registration, listing, request, transfer, approval, and denial.

### Client & Application Layer

- **User flows**: register land, view own lands, list for sale, request transfer, approve/deny incoming requests, verify ownership, inspect ownership history, explore listed lands.
- **Admin flows**: dashboard, registered lands, pending requests, lands for sale, land history, recent transfers.
- **Wallet integration**: MetaMask/Web3 browser connection via [`web3/connect.js`](web3/connect.js).
- **Off-chain auth service**: Express + MySQL login endpoints for users/admins in [`server.js`](server.js).
- **Database schema**: MySQL dump in [`dlosub.sql`](dlosub.sql).

### Validation Evidence (Local)

The smart contract has an executable Truffle test suite in [`test/LandRegistry.test.js`](test/LandRegistry.test.js), validated on a local Ganache chain.

Observed local run (Ganache, `truffle test --network development`):

| Result | Evidence |
|---|---|
| 9 / 9 tests passing | registration, duplicate prevention, access control, request validation, atomic transfer, denial, views, local latency probe |
| `registerLand` gas | 375,525 |
| `approveTransfer` gas | 127,745 |
| Local registration latency | ~105 ms median (n = 10; range 89–118 ms; local chain, not a public-network benchmark) |

> These numbers are **local development measurements**, useful for regression and feasibility checks; they are not substitutes for testnet/mainnet benchmarking.

---

## Architecture

```mermaid
flowchart LR
    U[Landowner / Buyer] -->|MetaMask| W[Web3 Browser Client]
    A[Administrator] -->|Browser| AD[Admin Dashboard]
    W --> SC[LandRegistry.sol\nEthereum / Ganache]
    AD --> SC
    W -->|Login| API[Express API\nserver.js]
    AD -->|Admin Login| API
    API --> DB[(MySQL\ndlosub.sql)]
    SC --> EVT[Events & Ownership History]
    EVT --> W
    EVT --> AD
```

### Design Rationale

- **On-chain**: ownership state, transfer authorization, provenance history, auditable events.
- **Off-chain**: session/auth bootstrap and operational UI concerns.
- **Current tradeoff**: simpler prototype delivery now; stronger decentralization, privacy, and verifiable credentials are explicit next research steps.

---

## Repository Structure

```text
.
├── contracts/                  # Solidity smart contracts
│   ├── LandRegistry.sol        # Core land registry and transfer logic
│   └── Migrations.sol
├── migrations/                 # Truffle deployment scripts
├── test/                       # Truffle/Ganache contract tests
│   └── LandRegistry.test.js
├── web3/                       # User-facing Web3 interaction scripts
├── admin/                      # Admin dashboard scripts/pages
├── src/                        # Frontend pages/assets served by lite-server
├── landing/                    # Landing/login pages
├── server.js                   # Express auth/API server (MySQL)
├── dlosub.sql                  # MySQL schema + seed users/admin
├── truffle-config.js           # Truffle network/compiler config
├── contract-config.js          # Frontend contract address/ABI config
├── build/contracts/            # Truffle build artifacts
└── README.md
```

> Note: The repository currently contains some duplicated root/src assets from earlier iterations. Consolidation is a planned cleanup item.

---

## Smart Contract Interface

### Core Data Structures

- `Land { id, plotNumber, area, district, city, state, areaSqYd, owner, isForSale, transferRequest }`
- `OwnershipHistory { owner, timestamp }`

### Key Functions

| Function | Purpose | Access |
|---|---|---|
| `registerLand(...)` | Register a new parcel; reject duplicates | Any wallet |
| `putLandForSale(landId)` | Mark parcel as transferable | Land owner |
| `requestTransfer(landId)` | Request purchase/transfer | Non-owner buyer |
| `approveTransfer(landId)` | Transfer ownership, clear request, append history | Land owner |
| `denyTransfer(landId)` | Reject pending request | Land owner |
| `verifyLand(landId)` | Return parcel metadata and owner | Public view |
| `getLandsByOwner(address)` | List parcel IDs owned by address | Public view |
| `getPendingTransferRequests(address)` | Pending requests for owner | Public view |
| `getAllPendingTransferRequests()` | Global pending requests | Public view |
| `getAllLands()` | Enumerate all parcels | Public view |
| `getPastOwnershipDetails(landId)` | Ownership provenance chain | Public view |

### Events

`LandRegistered`, `LandForSale`, `TransferRequested`, `LandTransferred`, `TransferApproved`, `TransferDenied`.

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Ganache (GUI or CLI)
- Truffle (`npm install -g truffle` or use local dev dependency)
- MetaMask browser extension
- MySQL/MariaDB (for auth flows)

### 1) Install Dependencies

```bash
npm install
```

### 2) Start Local Blockchain

```bash
npm run chain
```

This starts Ganache on `127.0.0.1:7545` with **chain ID 1337**, **network ID 5777**, and deterministic accounts (matching [`truffle-config.js`](truffle-config.js)).

### 3) Compile & Deploy Contracts

```bash
npm run deploy
```

This compiles, migrates, and regenerates both [`contract-config.js`](contract-config.js) and [`src/contract-config.js`](src/contract-config.js) from the build artifact. No manual address copying is needed. The deterministic local deployment address is `0xCfEB869F69431e42cdB54A4F4f105C19C080A601`.

### 4) Configure Database (Auth Layer)

Create the `dlosub` database and import the schema:

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS dlosub CHARACTER SET utf8mb4;"
mysql -u root -p dlosub < dlosub.sql
```

Adjust the credentials in [`server.js`](server.js) if your local MySQL user is not `root` with an empty password. The seed accounts are development-only; replace their MD5 hashes before any real deployment.

### 5) Run the Application

```bash
npm run dev
```

- `server.js`: Express auth server (default `http://localhost:3000`); requires MySQL to be running and `dlosub` imported
- `lite-server`: static frontend (configured by `bs-config.json`)

To run only the backend: `node server.js`.

### 6) Connect MetaMask (Manual Step)

MetaMask is a browser extension, so this part cannot be automated from the CLI. After Ganache and the app are running:

1. Install the MetaMask browser extension.
2. Add a network manually:
   - Network name: `DLOSUB Local`
   - RPC URL: `http://127.0.0.1:7545`
   - Chain ID: `1337`
   - Currency symbol: `ETH`
3. In the Ganache terminal, copy the private key of one of the deterministic accounts.
4. In MetaMask: **Import Account** -> paste the private key.
5. Open `http://localhost:3000` and approve the connection request.

If you restart Ganache, the chain resets: run `npm run deploy` again. If MetaMask reports a nonce mismatch, clear its activity data under **Settings -> Advanced -> Clear activity tab data**.

**Troubleshooting wrong network.** If the dashboard shows `Returned values aren't valid` or MetaMask reports `range ... exceeds limit of 10000`, MetaMask is still on another network (usually Ethereum Mainnet). Select **DLOSUB Local**; verify RPC `http://127.0.0.1:7545` and chain ID `1337`, and confirm the imported Ganache account shows 1000 ETH. If a network with chain ID 1337 already exists but points to a different RPC, edit or remove it and re-add. The connect buttons now attempt an automatic network switch when the chain is not 1337.

---

## Testing

### Smart Contract Tests

```bash
# terminal 1
npx ganache --host 127.0.0.1 --port 7545

# terminal 2
npx truffle test --network development
```

The test suite covers registration, duplicate detection, access control, transfer lifecycle, provenance history, and view functions.

### Local Deployment Smoke Test

```bash
# terminal 1
npm run chain

# terminal 2
npm run deploy
npm run smoke
```

The smoke test registers a unique parcel through Web3, then reads it back with `verifyLand`. Observed result: contract `0xCfEB869F69431e42cdB54A4F4f105C19C080A601`, transaction confirmed, `gasUsed = 375624`.

### Auth/API Smoke Test (Manual)

Verified against a temporary local MariaDB 11.8 instance with [`dlosub.sql`](dlosub.sql) imported:

| Request | Observed result |
|---|---|
| `POST /login` with a valid user | `200`, JWT + `userId` |
| `POST /login/admin` with a valid admin | `200`, JWT + `adminID` |
| `POST /login` with a wrong password | `401`, `Incorrect UserId or password` |
| `POST /login` with missing fields | `400`, `UserId and password required` |
| `GET /` | `200`, serves the frontend |

CORS allows `http://localhost:*` and `http://127.0.0.1:*`, plus requests without an `Origin` header (top-level page loads). Foreign origins are rejected. Automated API integration tests are not yet included.

### Current Test Scope

| Layer | Status | Notes |
|---|---|---|
| Solidity contract | **Present** | `test/LandRegistry.test.js` (9 passing locally) |
| Local deployment | **Verified** | `npm run deploy` + `npm run smoke` against Ganache |
| Frontend/UI | Not yet automated | Manual validation through browser flows |
| API/auth | **Verified manually** | Valid/wrong/missing login cases tested; automated integration tests pending |
| Security audit | Not yet performed | Slither/Mythril/formal review planned |

---

## Security & Limitations (Transparent by Design)

This is a research prototype, not production-ready land infrastructure. Key limitations are documented intentionally:

- **No on-chain RBAC/governance** beyond parcel-owner checks; admin control is off-chain.
- **MD5 password hashing and hardcoded local secrets** in `server.js`/sample SQL are development-only and must be replaced (bcrypt/argon2, env vars, secret manager).
- **No IPFS/document hash integration in the current runtime flow** despite being a natural extension; document integrity anchoring is planned.
- **No formal smart-contract audit**, fuzzing, or static analysis pipeline yet.
- **Duplicate root/src assets** increase maintenance risk and should be consolidated.
- **Public-chain privacy, legal identity binding, and regulatory compliance** are open research/deployment challenges.

Documenting these gaps is deliberate: it makes the project credible for academic review and identifies fundable work packages.

---

## Research Roadmap

### Phase 1 — Hardening (Short Term)
- Replace MD5 with bcrypt/argon2; move secrets to environment variables.
- Add input validation, rate limiting, and API integration tests.
- Consolidate `src/` vs root duplication; add CI for lint/test/compile.
- Add Slither/Mythril checks and threat model documentation.

### Phase 2 — Verifiable Land Records (Mid Term)
- Anchor deed/document hashes on-chain (IPFS CID or SHA-256 commitments).
- Add role-based authority model (registrar, notary, auditor, owner).
- Introduce multi-signature or approval workflows for sensitive transfers.
- Deploy to Sepolia/Holesky and publish reproducible benchmarks.

### Phase 3 — Advanced Research (Funding-Oriented)
- **Privacy-preserving verification**: ZK proofs for ownership/eligibility without exposing full records.
- **Identity layer**: DID/VC-based identity binding for citizens and officials.
- **Interoperability**: standards-based APIs for government land systems.
- **Formal methods**: property-based testing and formal verification of transfer invariants.
- **Socio-technical evaluation**: usability, trust, and adoption studies with stakeholders.

---

## For Professors, Reviewers, and Funding Partners

DLOSUB is suitable as a seed project for research in **blockchain governance, secure registries, smart-contract assurance, and public-sector digitization**. I am seeking mentorship, collaboration, and funding to evolve this prototype into a rigorously evaluated pilot.

### Collaboration / Funding Work Packages

1. **Security & Formal Assurance** — audit, threat modeling, invariant testing, formal verification.
2. **Privacy-Preserving Land Records** — zero-knowledge selective disclosure, encrypted document workflows.
3. **Identity & Governance** — DID/VC integration, multi-stakeholder authorization, policy encoding.
4. **Pilot & Impact Evaluation** — testnet pilot, performance benchmarking, user studies, policy recommendations.

### What I Can Provide

- Working prototype codebase and reproducible local test setup.
- Clear baseline architecture, contract interface, and measured local results.
- Research problem framing grounded in land-governance challenges.

### What Support Enables

- Secure, auditable, and privacy-aware land-record infrastructure research.
- Publishable evaluation (security, performance, usability, governance).
- A pathway from academic prototype to responsible real-world pilot.

---

## Screenshots

| Dashboard | Register Land | Verify Land |
|---|---|---|
| ![Dashboard](https://github.com/user-attachments/assets/20456645-4f15-495c-86ba-45efd81d9e90) | ![Register Land](https://github.com/user-attachments/assets/82388ce0-c4c6-4f1c-a1bb-70b88564c295) | ![Verify Land](https://github.com/user-attachments/assets/5aa98812-17b3-480d-b439-9054db12e0d8) |

| Explore Lands | Approve Transfer | Admin Dashboard |
|---|---|---|
| ![Explore Lands](https://github.com/user-attachments/assets/5620cc65-cd7f-4538-bc5f-93ecf5998d6b) | ![Approve Transfer](https://github.com/user-attachments/assets/7d4534e6-3022-40ed-bc43-a4a7a5184393) | ![Admin Dashboard](https://github.com/user-attachments/assets/d65dfcc0-c958-430d-89cf-62e96f5e2daa) |

---

## Citation

If you reference this project, please cite:

```bibtex
@software{dlosub2026,
  author = {Kandel, Isha},
  title = {DLOSUB: Decentralized Land Ownership System Using Blockchain},
  year = {2026},
  note = {Research prototype for blockchain-based land registry workflows}
}
```

---

## Acknowledgments

- Ethereum, Solidity, Truffle, and Ganache communities.
- Open-source Web3 and frontend tooling contributors.
- Faculty mentors and reviewers guiding the research direction.

## License

ISC (see [`package.json`](package.json)). Consider adding a dedicated `LICENSE` file before external distribution.
