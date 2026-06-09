#  Decentralized Land Ownership Registry System using Blockchain
> An Immutable, High-Integrity Distributed Ledger dApp for Real Estate Provenance and Secure Property Transfer.

---

##  Project Overview
This specialized decentralized application transforms traditional land registries into transparent, tamper-proof architectural structures. By leveraging smart contract execution logic, the platform removes centralized friction points, authenticates legal property bounds, and mitigates unauthorized land ownership modifications.

---

##  System Architecture & Tech Stack

###  Blockchain Core
- **Smart Contracts:** `Solidity` (Immutable execution state logic governing titles, verification, and transfers)
- **Framework & Compilation:** `Truffle Suite` (Configured via `contract-config.js` & `truffle-config.js` for migration maps)
- **Interplanetary File System (IPFS):** Integrated for cryptographic hashing of legal deeds and geospatial assets (Off-chain secure mapping)

###  Application Runtime Layer
- **Middleware & Services:** `Node.js` + `Express.js` (Orchestrated synchronously via `server.js` and `authentication.js`)
- **Enterprise Ledger State:** `MySQL` / `PostgreSQL` (Relational ledger index tracking using schema `diosub.sql` for low-latency operational queuing)
- **Client Presentation Matrix:** Vanilla HTML5/JS framework containing explicit nodes (`dashboard.html`, `verifyLandOwnership.html`, `ownershipHistory.html`) interfacing via standard injection scripts.

---

##  Key Engineering Features

*   **Verifiable Ownership Lineage:** Computes complete title historical sequences dynamically, exposing any retroactive alterations through explicit blockchain signature checking.
*   **Cryptographic Asset Authorization:** Restricts marketplace interactions (`putLandForSell.html`, `requestLandTransfer.html`) via custom multi-factor Solidity modifier structures.
*   **Synchronized Hybrid Database Engine:** Pairs highly scalable SQL querying capabilities (`diosub.sql`) alongside the security primitives of the underlying Ethereum blockchain framework.

---

##  Repository Structure

```text
├──  contracts           # Core Solidity smart contracts establishing immutable ownership registers
├──  admin               # Administrative scripts and policy controls 
├──  src                 # Client UI state machinery, cryptographic wrappers, and Web3 engines
├──  server.js           # API backbone linking client presentation files with storage ledgers
├──  diosub.sql          # Relational structure schemas modeling scalable background query maps
├──  authentication.js   # Middleware enforcing access rights across client routing operations
└──  truffle-config.js   # EVM compiler properties, gas limits, and testnet network matrices
```

---

##  Core Focus Areas for Research Expansion
*   **Cross-Chain Interoperability:** Evaluating cross-chain bridge standards (e.g., CCIP) to dynamically verify ownership properties across multiple EVM-compatible networks.
*   **Trusted Execution Environments:** Testing data privacy models by executing high-stakes ownership matching within hardware-isolated boundaries (Intel SGX) before committing transactions.
*   **Zero-Knowledge Land Valuation:** Utilizing Zero-Knowledge Proofs (ZKPs) to verify financial solvency or tax validation thresholds without compromising corporate or private transaction data.
*   <img width="2048" height="1280" alt="Dashboard-1" src="https://github.com/user-attachments/assets/20456645-4f15-495c-86ba-45efd81d9e90" />
<img width="2048" height="1100" alt="Register-Land-2" src="https://github.com/user-attachments/assets/a54dc69d-96fd-4322-98bd-eb8e57e33bbc" />
<img width="2048" height="1105" alt="Verify-land" src="https://github.com/user-attachments/assets/5aa98812-17b3-480d-b439-9054db12e0d8" />
<img width="2048" height="1058" alt="See-lands" src="https://github.com/user-attachments/assets/5620cc65-cd7f-4538-bc5f-93ecf5998d6b" />
<img width="2048" height="1280" alt="Approve-lands" src="https://github.com/user-attachments/assets/7d4534e6-3022-40ed-bc43-a4a7a5184393" />
<img width="2048" height="1280" alt="Admin-dashboard" src="https://github.com/user-attachments/assets/d65dfcc0-c958-430d-89cf-62e96f5e2daa" />
<img width="2048" height="1280" alt="Lande-record" src="https://github.com/user-attachments/assets/3c4c0574-c67d-4db0-91c7-8b29e5d197d8" />
<img width="2048" height="1280" alt="ganache-1" src="https://github.com/user-attachments/assets/7939d816-564d-45f8-8401-374e004ba4d4" />
<img width="2048" height="1280" alt="Ganache-2" src="https://github.com/user-attachments/assets/55e89462-0052-4961-8b9e-e548615cc5e0" />
<img width="2048" height="1280" alt="Ganche-3" src="https://github.com/user-attachments/assets/6d72a1d8-387a-41ca-bc10-a7f64382e3ed" />
<img width="2048" height="1280" alt="Register-land" src="https://github.com/user-attachments/assets/82388ce0-c4c6-4f1c-a1bb-70b88564c295" />

