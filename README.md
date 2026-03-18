# Tokenized Fund Backend Service

This Node.js backend (TypeScript, Express.js) exposes a RESTful API for managing investors and fund operations in a tokenized fund. It integrates with Ethereum smart contracts (ComplianceManager, FundManager) using ethers.js and persists data in PostgreSQL via TypeORM.

## Features
- REST endpoints for all ComplianceManager and FundManager contract functions
- PostgreSQL storage for investors
- Secure, auditable, and scalable
- OpenAPI docs at `/api-docs`

## Setup
1. Clone the repo and install dependencies:
   ```sh
   npm install
   ```
2. Configure `.env` with your DB and blockchain settings.
3. Start PostgreSQL and ensure the database exists.
4. Run the server:
   ```sh
   npx ts-node-dev src/index.ts
   ```

## API Docs
Visit [http://localhost:3000/api-docs](http://localhost:3000/api-docs) after starting the server.

## Endpoints
- `/compliance/*` — ComplianceManager actions
- `/fund/*` — FundManager actions

## Security
- Uses `helmet` for HTTP headers
- Uses `morgan` for audit logging

## License
MIT
