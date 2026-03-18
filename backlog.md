# Feature Backlog

## Investor Entity Enhancement

- **Enhance Investor entity with business-required fields**
  - Add fields for name, last name, birth date, address, and other relevant information.
  - Integrate KYC (Know Your Customer) and AML (Anti-Money Laundering) checks.
  - Store KYC/AML status in the Investor entity.
  - Only allow investors who have passed KYC/AML to be added and enabled for share purchases.

## Queue-based Investor Onboarding

- **Implement queue subscription for investor onboarding**
  - Create a queue to handle investor onboarding requests.
  - Subscribe to the queue to process onboarding events.
  - Only process onboarding events for investors who have passed KYC/AML.

- **Trigger addInvestor after KYC/AML event**
  - Create an event to trigger the addition of an investor.
  - Only trigger the addition of an investor after they have passed KYC/AML.

---
Add more feature backlog items below as needed.
