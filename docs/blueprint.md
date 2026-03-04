# **App Name**: SentinelFlow

## Core Features:

- Secure User Authentication & Authorization: Manage user roles (Admin/Analyst) and control access using Firebase Authentication and Firestore-based role definitions.
- Real-time Fraud Dashboard: Display a live stream of transactions with fraud probabilities, key performance indicators, and color-coded risk levels based on Firestore data.
- Transaction Ingestion & Scoring: Simulate real-time transaction ingestion and score them using an external LSTM deep learning model API via secure Cloud Functions, storing results in Firestore.
- Alert Management System: Automatically generate, list, and manage fraud alerts from Firestore, allowing analysts to review, assign, and update their status.
- Explainable AI Visualizations: Visualize per-feature contribution scores from the LSTM model for fraud predictions using a bar chart tool, offering insights into model decisions.
- Admin Global Settings: Provide an administrative interface to configure system-wide parameters like the fraud detection threshold, stored in Firestore.

## Style Guidelines:

- A sophisticated dark theme: Background color of dark bluish-grey (#1A1F23) for reduced eye strain and a professional feel. The primary action color is a strong, professional blue (#3699E0), evoking reliability and data focus.
- The accent color is a vibrant cyan (#18E2E2), chosen to draw immediate attention to alerts, critical statuses, and important highlights, creating visual urgency within the dark interface.
- Headline and body font: 'Inter' (sans-serif), chosen for its modern, clean, and highly readable qualities, essential for dashboards displaying complex data and analytical insights.
- Utilize crisp, modern line-based icons for clarity and to maintain the platform's professional and data-centric aesthetic, particularly for dashboard elements and navigation.
- Implement a responsive, desktop-first layout with well-structured grids and card-based designs, ensuring optimal organization of real-time data, KPIs, and detailed transaction views, with usability on tablets/mobile.
- Subtle, smooth animations for real-time data updates and interactive elements, providing clear feedback without distracting from the critical analytical content, particularly when loading data or expanding alerts.