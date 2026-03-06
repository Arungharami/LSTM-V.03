# LSTM: Real-Time Credit Card Fraud Detection Platform

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com)
[![Version](https://img.shields.io/badge/version-1.0.0-blue)](https://github.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

An advanced, AI-powered platform for real-time credit card fraud detection, inspired by the research paper *"Deep Learning for Real-Time Fraud Detection: Enhancing Credit Card Security in Banking Systems"*. This application provides a hands-on demonstration of how Long Short-Term Memory (LSTM) networks can be leveraged to build a robust, efficient, and intelligent security system.

![LSTM Platform Screenshot](https://storage.googleapis.com/studiopaper-assets/product-screen-1.png)

## Core Concept

The financial industry faces ever-growing threats from sophisticated credit card fraud. Traditional rule-based systems are no longer sufficient. This project implements the core findings of the research paper, which proves that Deep Learning models, specifically **Long Short-Term Memory (LSTM) networks**, significantly outperform traditional machine learning algorithms in detecting complex fraud patterns in real-time.

This application serves as a practical, interactive UI built on top of that concept, demonstrating how such a system would operate in a real-world banking environment.

## Key Features

This platform provides all the necessary tools for a fraud analyst to monitor, investigate, and manage potentially fraudulent activities.

-   **Live Dashboard:** Get a real-time overview of transaction activity with key performance indicators (KPIs) like total transactions, open alerts, and the current fraud rate.
-   **Real-Time Alerts:** High-risk transactions flagged by the AI model are immediately surfaced in the Alerts queue for investigation.
-   **AI-Powered Explanations:** For each alert, the platform uses a generative AI model to provide a clear, natural-language explanation of *why* the transaction was flagged, turning a "black box" prediction into an actionable insight.
-   **Interactive Analytics:** Visualize model performance with metrics like Precision, Recall, and F1-Score. Monitor trends with charts showing fraud over time and the distribution of fraud probability scores.
-   **Generative AI Simulation:** Use natural language to generate realistic, synthetic transaction data. This allows users to simulate specific fraud scenarios (e.g., "a series of small purchases in different countries") and test the model's response.
-   **Comprehensive Case Management:** Assign alerts to analysts, add investigation notes, and update the status of each case directly within the alert details page.

## Technology Stack

The application is built with a modern, powerful tech stack designed for performance and scalability.

-   **Frontend:** [Next.js](https://nextjs.org/) (with App Router), [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
-   **UI Components:** [ShadCN/UI](https://ui.shadcn.com/)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **Generative AI:** [Google's Genkit](https://firebase.google.com/docs/genkit) with the Gemini family of models.
-   **Charts & Visualization:** [Recharts](https://recharts.org/)

## Project Structure

The codebase is organized to be clean, modular, and easy to navigate.

```
src/
├── app/                # Next.js App Router pages and layouts
├── components/         # Reusable React components (UI, layout, features)
├── ai/                 # Genkit flows for generative AI logic
│   ├── flows/
│   │   ├── explain-fraud-prediction.ts
│   │   └── generate-synthetic-transactions.ts
│   └── genkit.ts       # Genkit configuration
├── lib/                # Shared utilities, types, and mock data
└── hooks/              # Custom React hooks
```

## Getting Started

Follow these steps to run the application locally.

### Prerequisites

-   [Node.js](https://nodejs.org/en) (version 18 or later)
-   [npm](https://www.npmjs.com/) (or yarn/pnpm)

### 1. Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/your-repo/lstm-fraud-detection.git
cd lstm-fraud-detection
npm install
```

### 2. Environment Variables

The application uses Google's Genkit for its AI features, which requires an API key for the Gemini models.

1.  Create a `.env.local` file in the root of the project.
2.  Obtain an API key from [Google AI Studio](https://aistudio.google.com/app/apikey).
3.  Add the key to your `.env.local` file:

```
GEMINI_API_KEY=your_api_key_here
```

### 3. Running the Application

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:9002`.

## How It Works

The platform seamlessly integrates a Next.js frontend with a powerful Genkit AI backend.

### Frontend

The user interface is built as a Single Page Application (SPA) using Next.js and React. All components are responsive and designed for a clean, modern user experience. Client-side state management handles interactivity, while API routes are used to communicate with the AI backend.

### AI Backend (Genkit)

Genkit orchestrates the calls to Google's generative AI models. The platform uses two primary flows:

1.  **`generateSyntheticTransactions`**: Located in `src/ai/flows/generate-synthetic-transactions.ts`, this flow takes a natural language prompt from the user (e.g., "5 transactions with one high-value international purchase") and uses a powerful LLM to generate a JSON array of realistic transaction data conforming to a predefined schema. This is what powers the Simulation page.

2.  **`explainFraudPrediction`**: Located in `src/ai/flows/explain-fraud-prediction.ts`, this flow receives details about a fraudulent transaction (amount, location, merchant, etc.) and the model's raw explanation scores. It then prompts an LLM to synthesize this data into a concise, human-readable paragraph explaining why the transaction is considered suspicious. This makes the AI's decision-making process transparent to the analyst.

## Future Work

Building on the foundation of this project and the original research paper, future enhancements could include:

-   **Live Data Integration:** Connect the platform to a real-time data streaming pipeline (e.g., Kafka) for live transaction processing.
-   **Enhanced Explainability (XAI):** Integrate more advanced XAI techniques to provide even deeper insights into the model's predictions.
-   **Model Retraining Pipeline:** Build a system for automatically retraining and deploying the LSTM model as new fraud patterns emerge.
-   **Blockchain Integration:** Explore combining the LSTM model with blockchain-based transaction verification for an additional layer of security.

---

This project was created to bridge the gap between academic research and practical application, demonstrating the transformative potential of AI in securing our financial systems.
