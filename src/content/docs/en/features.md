---
title: Core Features Guide
description: Explore the built-in calculator keypad, on-device offline AI voice entry, true credit card billing & installments, split debts, and Monte Carlo retirement simulation.
locale: en
docSlug: features
category: guide
order: 2
keywords: [calculator, keypad, AI, voice logging, wllama, WASM, credit card, installments, budget, retirement, Monte Carlo, "0050", debt]
---

## 1. Built-In Calculator Keypad & Fast Entry

Record multi-item grocery runs or split dinners without switching to another calculator app:

- **Inline Arithmetic**: Enter `+`, `-`, `×`, and `÷` expressions directly inside the expense keypad with instant live totals.
- **Pinned Accounts & Smart Guards**: Keep everyday accounts pinned at the top and receive clear alerts when a transaction exceeds an account balance or card credit limit.
- **Recurring Schedules**: Automate rent, salary, phone bills, and subscriptions so fixed entries stay up to date.
- **SMS Share Target Parsing**: Share bank card notification SMS messages straight to Easy Accounting on Android / PWA to auto-fill the amount and merchant.

---

## 2. On-Device Offline AI Voice & Text Entry

Easy Accounting embeds an **on-device AI inference engine (`wllama` / WebAssembly + quantized 58M language model + Protocol v2 tool-calling)** — zero paid API keys required and zero prompts transmitted to external AI servers:

- **Natural Multi-Item Parsing**: Speak or type *"Beef noodles 180 and iced latte 85 on E.SUN credit card"* and watch it parse multiple entries, categories, and payment accounts in one pass.
- **OPFS Local Model Cache**: The compact quantized model downloads once into your browser’s Origin Private File System (OPFS), enabling completely offline AI inference afterward.
- **Semantic Guardrails & Rule Fallback**: On memory-constrained devices or before the model is downloaded, a deterministic offline parser handles everyday inputs smoothly.

> **Verifiable Privacy**: Inspect the browser DevTools Network tab while using AI entry — zero external inference API requests leave your device.

---

## 3. True Credit Card Billing & Real Installments

Unlike basic trackers that lump credit card swipes together with cash spending, Easy Accounting models real billing cycles accurately:

- **Real-Time vs. Billed Separation**: Based on each card’s statement cut-off date, transactions automatically separate into **Current Billed Statement** and **Upcoming Unbilled Cycle**.
- **True Multi-Month Installments**: Recording a 12-month installment automatically distributes scheduled amounts across future billing cycles without distorting your current month’s cash flow.
- **Clean Bill Settlement**: Paying your credit card transfers funds from your bank account to the card account without double-counting expenses.

---

## 4. Liquid Budget Wave, Calendar & Multi-Ledger Tracking

- **Liquid Budget Wave Gauge**: A calm, animated wave gauge visualizes remaining monthly budget at a glance.
- **Donut Breakdowns & Cross-Month Comparison**: Compare spending categories across months, years, or custom date ranges.
- **Cash-Flow Calendar**: Inspect daily income, expense totals, and individual items in a visual calendar grid.
- **Multi-Ledger & Debt/Split Tracking**: Separate Personal, Travel, and Family ledgers, and track IOUs / group-dinner reimbursements by contact until settled.

---

## 5. Monte Carlo Retirement Simulation & Historical Resampling

Plan long-term financial independence directly alongside your everyday ledger:

- **Monte Carlo Simulation**: Run thousands of stochastic trajectories using your savings rate, expected return, volatility, inflation, and post-retirement withdrawal rate to view success probability and P10 / P50 / P90 wealth percentiles.
- **Historical Block Resampling**: Stress-test your retirement plan against real historical market return sequences including **Taiwan Total Return Index (IR0001)**, **Yuanta Taiwan Top 50 (0050)**, and the **S&P 500**.
- **Live Balance Seed**: Pull your current net account balances directly as your starting capital.
