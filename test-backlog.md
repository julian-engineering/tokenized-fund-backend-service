# Test Backlog

## Integration with Smart Contracts

- **Test contract ABI compatibility**
  - Ensure backend tests fail if the smart contract ABI changes in a way that breaks integration (e.g., function signatures, parameter types, or event changes).
  - The backend should fetch or sync the latest ABI from the contracts repo before running integration tests.
  - If the contract changes and the backend is not updated, integration tests must fail, alerting the team to update the backend code or contract ABI.

---
Add more test backlog items below as needed.
