# ZK Credit Bureau — frontend

Zero-Knowledge Credit Bureau & Undercollateralized DeFi Engine

## Overview

Users generate client-side zero-knowledge proofs (Noir / RISC Zero) over off-chain cash-flow signals (Open Banking history, Stripe revenue, anchor volume) without revealing raw transaction data. A Soroban verifier contract validates the proof and mints a non-transferable Credit Tier Token that dynamically adjusts a borrower's LTV in a lending pool, with repayment split automatically from incoming Stellar payment streams.

This repo is the web client: wallet connect (Freighter), contract interaction
against `credit_verifier`, and the account/withdrawal UI.

## Stack

- Next.js 14 (App Router) + TypeScript
- `@stellar/stellar-sdk`, `@stellar/freighter-api`

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Status

Boilerplate scaffold — wallet connect and contract calls in
`src/lib/stellar.ts` are stubs pending the `credit_verifier` ABI.
