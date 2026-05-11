# LSTM Fraud Detection Platform

<p align="center">
  <strong>Real-time credit card fraud detection prototype with analyst dashboards, explainable alert review, and AI-assisted transaction simulation.</strong>
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-black">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-React-blue">
  <img alt="Genkit" src="https://img.shields.io/badge/Genkit-Gemini-673ab7">
  <img alt="Fraud Detection" src="https://img.shields.io/badge/AI-Fraud%20Detection-red">
  <img alt="Explainable AI" src="https://img.shields.io/badge/XAI-Explainable%20Alerts-0f766e">
</p>

---

## Overview

This project is an applied AI product prototype for credit card fraud detection and analyst review workflows. It demonstrates how a risk operations team could monitor transactions, review high-risk alerts, inspect explanation signals, and generate synthetic fraud scenarios for testing and demonstration.

The repository connects three portfolio themes:

- **Fraud detection** for financial services and payment systems
- **Explainable AI** for making model outputs easier to inspect and trust
- **AI product engineering** through a usable Next.js dashboard and Genkit-powered workflows

## Problem Solved

Fraud detection systems are most useful when model predictions are paired with a clear review experience. Analysts need to understand:

- Which transactions are high risk
- Why a transaction was flagged
- Which features contributed to the risk score
- How fraud patterns change over time
- How different synthetic scenarios affect alerts and scores

This project presents that workflow as an interactive product prototype rather than a notebook-only model demo.

## Features

| Feature | Description |
|---|---|
| Live Dashboard | Shows transaction volume, open alerts, fraud rate, and recent activity |
| Alert Review | Lists suspicious transactions for analyst investigation |
| Explainability View | Displays feature-level explanation signals for flagged transactions |
| Analytics | Visualizes fraud trends and fraud probability distributions |
| Synthetic Transaction Generation | Uses natural language prompts to create realistic transaction test scenarios |
| AI Explanation Flow | Converts prediction metadata into analyst-friendly explanation text |
| Case Management Concept | Supports alert status, assignment, and investigation notes concepts |

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15, App Router |
| Language | TypeScript |
| UI | React, shadcn/ui-style components, Tailwind CSS |
| AI workflow | Genkit, Gemini model integration |
| Validation | Zod schemas |
| Charts | Recharts |
| Package manager | npm |

## Architecture

```text
LSTM-V.03/
├── src/
│   ├── app/                         # Next.js app routes and layouts
│   ├── ai/                          # Genkit configuration and AI flows
│   │   ├── flows/
│   │   │   ├── explain-fraud-prediction.ts
│   │   │   └── generate-synthetic-transactions.ts
│   │   └── genkit.ts
│   ├── components/                  # Dashboard, alerts, analytics, layout, and UI components
│   ├── hooks/                       # Shared React hooks
│   └── lib/                         # Demo data, types, placeholder images, and utilities
├── docs/
│   └── blueprint.md
├── package.json
└── README.md
```

### AI flows

- `explain-fraud-prediction.ts` turns fraud prediction details into readable analyst explanations.
- `generate-synthetic-transactions.ts` creates synthetic transaction examples from natural language prompts.
- `genkit.ts` configures Genkit with the Gemini model provider.

## Setup Instructions

### Prerequisites

- Node.js 18+
- npm
- A Gemini API key for Genkit-powered AI features

### Install

```bash
git clone https://github.com/Arungharami/LSTM-V.03.git
cd LSTM-V.03
npm install
```

### Configure environment

Create a local environment file:

```bash
cp .env.example .env.local
```

If `.env.example` is not present, create `.env.local` manually:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Do not commit `.env.local` or real API keys.

### Run the app

```bash
npm run dev
```

The app runs on:

```text
http://localhost:9002
```

### Run Genkit locally

```bash
npm run genkit:dev
```

For watch mode:

```bash
npm run genkit:watch
```

### Build

```bash
npm run build
npm run start
```

## Usage Examples

Typical fraud analyst workflow:

1. Open the dashboard to review transaction and alert KPIs.
2. Inspect recent transactions and high-risk flags.
3. Open an alert to review risk score and explanation signals.
4. Use analytics views to monitor fraud over time and probability distribution.
5. Generate synthetic transaction scenarios to test how the system responds.
6. Record or review investigation notes as part of the case-management concept.

Example synthetic scenario prompt:

```text
Generate five credit card transactions with one high-value international purchase, one normal grocery purchase, and one unusual late-night electronics purchase.
```

## Screenshots

A screenshot is currently referenced from the prototype assets. For a stronger portfolio presentation, add repository-owned screenshots under `assets/screenshots/`.

Suggested screenshot set:

```text
assets/screenshots/
├── dashboard.png
├── alerts.png
├── explanation-view.png
├── analytics.png
└── simulation.png
```

## Model and Data Notes

This repository is a product prototype using demo/synthetic data and AI-assisted workflows. It should not be interpreted as a validated production fraud model without additional work.

Before any production use, the system would need:

- Real transaction data pipelines with privacy controls
- Model training, validation, and monitoring
- Evaluation with precision, recall, F1, PR-AUC, calibration, and false-positive review
- Human-in-the-loop review policies
- Security, compliance, and audit controls
- Bias, drift, and reliability checks

## Roadmap

### Phase 1: Portfolio readiness

- Polish README and project positioning
- Add repository-owned screenshots
- Add deployment link if available
- Add repository topics for AI/fraud/XAI discoverability

### Phase 2: Model demonstration

- Add documented synthetic dataset workflow
- Add sample evaluation notebook or report
- Add model-card style documentation
- Add PR-AUC, precision, recall, F1, and calibration examples

### Phase 3: Product depth

- Add persistent alert/case state
- Add analyst notes and review history
- Add role-based demo workflows
- Add threshold simulation and review-capacity planning

### Phase 4: Trustworthy AI layer

- Add SHAP/LIME-style explanation payload support
- Add audit logs for AI-assisted explanations
- Add monitoring and drift-detection concepts
- Add limitations and responsible-use documentation

## Related Links

- Lead.AI: https://www.lead-ai.us
- Hugging Face: https://huggingface.co/arun-gharami
- Lead.AI Labs: https://huggingface.co/lead-ai-labs
- Google Scholar: https://scholar.google.com/citations?user=uy4i5soAAAAJ&hl=en

## Author

**Arun Kumar Gharami**  
AI Engineer · Applied Researcher · QA Automation Engineer

Focus areas: trustworthy AI, explainable AI, fraud detection, predictive analytics, AI SaaS platforms, business automation, and QA automation.

## License

Add or confirm the project license before external reuse or production distribution. If this repository is intended to be open source, MIT is a suitable default for a frontend AI portfolio prototype.
