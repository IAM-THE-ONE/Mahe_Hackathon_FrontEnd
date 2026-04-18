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

## ☁️ How to Upload this Project to GitHub

Here is exactly how you can put this project on your GitHub profile:

### Step 1: Create a New Repository on GitHub
1. Go to your GitHub account on [github.com](https://github.com/new).
2. Click the **+** (plus icon) in the top right corner and click **New repository**.
3. Name your repository (e.g., `sentinel-ai-dashboard`).
4. Give it an optional description.
5. Leave it as "Public" or "Private".
6. **Do NOT** check the boxes to add a README, `.gitignore`, or license just yet (we want an empty container).
7. Click **Create repository**.

### Step 2: Push your local code via Terminal
You will need to open a Command Prompt, PowerShell, or the VS Code Terminal. Navigate to your project folder (`MAHE_PROJECT_FRONTEND - Copy/sentinel-ui`).

Run the following commands in order:

**Initialize the git folder (if not already initialized):**
```bash
git init
```

**Add all your files to the commit staging area:**
```bash
git add .
```

**Save/Commit these files:**
```bash
git commit -m "Initial commit: Sentinel AI Dashboard with Simulation Engine"
```

**Link your local project to your new GitHub Repository:**
*(Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with the exact URL GitHub provides you on the empty repo page)*
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

**Rename your default branch to main (Standard practice):**
```bash
git branch -M main
```

**Push your code up to GitHub:**
```bash
git push -u origin main
```

*(You may be prompted to log in to GitHub via a browser window at this stage. Proceed with login.)*

Congratulations! If you refresh your GitHub page, your code will be uploaded and live.
