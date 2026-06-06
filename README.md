# 🌌 Resume Intel — Premium AI Resume Analyzer & Copilot

Resume Intel is a state-of-the-art AI-powered career intelligence platform. Built with React and powered by Gemini 2.5, it goes beyond generic keyword scanners to provide in-depth semantic matching, simulated human recruiter audits, salary bargaining intelligence, predicted interview questions, and a fully interactive Resume Copilot.

The interface is built with premium dark mode aesthetics, featuring glowing neon accents, glassmorphic card overlays, responsive curves, and smooth animations.

---

## 📸 Dark Theme Screenshots

### 1. Landing Page
Featuring a dynamic hero with custom-masked upward curve, floating micro-widgets, and neon-themed grid lines.
![Landing Page](docs/screenshots/landing_dark.png)

### 2. Analysis Dashboard
Includes a score weight simulator to model recruiter preferences, interactive charts (Radar, Bar, Doughnut), and structured reports.
![Dashboard Page](docs/screenshots/dashboard_dark.png)

### 3. AI Intelligence Suite
The dashboard is packed with features: Interactive Resume Copilot, AI Interview Prep accordions, and Salary Negotiation Leverage gauges.
![AI Intelligence Features](docs/screenshots/features_dark.png)

---

## ✨ Core Features

1. **✍️ Interactive Resume Copilot**
   - Renders a live A4 sheet mockup preview of the ATS-refined resume.
   - Click on any section (summary, experience bullets, skills) to edit inline.
   - Manually refined text blocks propagate directly into DOCX/PDF downloads.
   
2. **💬 AI Interview Prep**
   - Predicts highly-probable technical and behavioral questions based on your resume gaps and the JD.
   - Reveals an in-depth answering strategy using the STAR method for each question.

3. **💰 Salary Negotiation Intelligence**
   - Computes a negotiation leverage score based on alignment.
   - Provides customized talking points and market rate estimates.

4. **🎛️ Score Weight Simulator**
   - Recalculates composite alignment scores on-the-fly.
   - Normalizes custom-defined slider weights to help users simulate different hiring manager profiles.

5. **📊 Advanced Visual Analytics**
   - Radar charts showing match dimensions (Skills, Experience, Responsibility, Certifications, Education).
   - Doughnut charts representing ATS parsing confidence breakdown.
   - Custom gauges for matching scores.

6. **📄 Automated PDF & DOCX Generation**
   - Download compiled evaluation reports.
   - Export fully refined resumes in a strict single-column, ATS-parseable layout.

---

## 🛠️ Tech Stack & Architecture

- **Frontend Framework:** React 19 (TypeScript enabled)
- **Styling:** Vanilla CSS (curated HSL palettes, responsive layouts, theme-safe styling tokens)
- **AI Core:** Gemini 2.5 API via `@google/genai`
- **Charts:** Chart.js with `react-chartjs-2`
- **PDF & Document Parsing:** `pdfjs-dist`, `mammoth`
- **Export Engines:** `jspdf`, `jspdf-autotable`, `docx`, `file-saver`

---

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js installed (v18+ recommended).

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/resume-intel.git
   cd resume-intel
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch the development server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in your browser. Configure your Gemini API key in the top-right settings modal to start analyzing!
