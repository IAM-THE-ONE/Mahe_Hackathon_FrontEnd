# Project Sentinel AI - UI

Project Sentinel AI is an advanced automotive cybersecurity dashboard built with Next.js and Tailwind CSS. It is designed to act as a 3-Layer Logic Gate system (Zero Trust, AI Anomaly, Digital Twin) for analyzing and neutralizing simulated CAN bus attacks (DoS, Replay, Injection) in real-time.

## 🚀 Features
- **Live Command Center:** Real-time metrics streaming for Speed, Brake Pressure, Engine Load, and AI Anomaly Scores.
- **Threat Simulation Engine:** Push-button simulations for DoS, Replay, and Injection attacks affecting live vehicle data.
- **Validation Analysis Graph:** Dynamic visual charting engine (using Recharts) mapping "Digital Twin" physical validation bounds vs actual commands to catch logic mismatches.
- **Automated Mitigation Protocols:** Active defense toggles that immediately shape traffic, mitigate hostile commands, and re-stabilize digital twin graphs.
- **Sentinel Syslog Daemon:** A functional terminal logger that traces anomalies, active mitigations, and systemic breaches using specialized color-coded priority alerts.

## 📋 Requirements
Because this is a modern JavaScript application, there is no Python `requirements.txt`. Instead, it uses `package.json` to manage dependencies.

**System Requirements:**
- [Node.js](https://nodejs.org/en) (Version 18.0.0 or higher is recommended)
- `npm` (Comes installed with Node.js by default)

**Core Dependencies Used:**
- Next.js (Frontend Framework)
- React / React DOM
- Tailwind CSS (Styling)
- Lucide-React (Iconography)
- Recharts (Data Visualization)

## 🛠️ Steps to Build and Run locally

Follow these steps to run the dashboard on your own machine.

1. **Install Dependencies**
   Navigate into the project directory and run:
   ```bash
   npm install
   ```
   *(This reads the `package.json` and downloads all required libraries).*

2. **Run the Development Server**
   Start the local Next.js server by running:
   ```bash
   npm run dev
   ```

3. **Open the Dashboard**
   Open your browser and navigate to:
   [http://localhost:3000](http://localhost:3000)

4. *(Optional) Building for Production*
   If you ever need to build a condensed production version instead of just running it in development:
   ```bash
   npm run build
   npm start
   ```

---




