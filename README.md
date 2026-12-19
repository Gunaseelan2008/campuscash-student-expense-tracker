<p align="center">
  <img src="assets/app_icon_3d.png" alt="CampusCash Logo" width="96" height="96" />
</p>

<h1 align="center">💰 CampusCash — Student Expense Tracker</h1>

<p align="center">
  <strong>Smart student-focused expense, budget, and savings goal manager for Android &amp; Windows.</strong><br/>
  Made by <strong>Guna</strong> 🚀
</p>

> ⚠️ **Repository Source Note:**  
> The original source code for CampusCash was accidentally deleted. The `src/`, `src-tauri/`, `package.json`, `index.html`, and `vite.config.js` files in this repository are **reconstructed dummy/placeholder source files** representing the application's Tauri v2 + React + Vite architecture.  
> **The real, fully functional compiled applications are included directly in this repository:**
> - 📱 **Android APK:** [`CampusCash_2.0.0.apk`](./CampusCash_2.0.0.apk)
> - 💻 **Windows Installer:** [`CampusCash_1.0.0_x64-setup.exe`](./CampusCash_1.0.0_x64-setup.exe)

---

## ✨ Features

- 🏠 **Dashboard & Available Budget:** Real-time calculation (`Available Budget = Monthly Budget - Normal Expenses - Savings Deposits`) with `On Track`, `Near Limit (80%+)`, and `Over Budget` indicators.
- 💸 **Expense & Savings Directory:** Add, edit, search, filter (by category & timeframe), and sort transactions with built-in per-category validation limits.
- 🎯 **Savings Goals & Deposits:** Create target goals, deposit with quick presets (`+₹100` to `+₹2,000`), automatically sync deposits with your monthly budget, and celebrate 100% completion.
- 📊 **Analytics & Charts:** Interactive category distribution donut chart and breakdown bars.
- 📅 **Previous Month Analysis:** Calendar-accurate breakdown of your previous month's spending.
- 📈 **6-Month Comparison:** Month-over-month delta analysis and 6-month historical spending trend.
- 💡 **Smart Saving Tips:** Rule-based actionable money-saving tactics tailored to your highest spending category.
- 📖 **Bilingual User Guide (English / தமிழ்):** Built-in searchable documentation and 6-step quickstart inside **About & Guide**.

---

## 📸 Screenshots (Android v2.0.0)

| Welcome & Onboarding | Mobile Dashboard | Expense Directory | Savings Goals |
| :---: | :---: | :---: | :---: |
| ![Onboarding](screenshots/01-onboarding.jpeg) | ![Dashboard](screenshots/02-dashboard.jpeg) | ![Expenses](screenshots/03-expenses.jpeg) | ![Savings Goals](screenshots/04-savings-goals.jpeg) |

| Spending Analytics | Smart Saving Tips | Settings & Tools | Bilingual User Guide |
| :---: | :---: | :---: | :---: |
| ![Analytics](screenshots/05-analytics.jpeg) | ![Smart Tips](screenshots/06-smart-tips.jpeg) | ![More Tools](screenshots/07-more-tools.jpeg) | ![User Guide](screenshots/08-user-guide.jpeg) |

---

## 📱 Android App — Installation Guide

- **Direct File:** [`CampusCash_2.0.0.apk`](./CampusCash_2.0.0.apk)
- **Google Drive Mirror:** [Download CampusCash APK](https://drive.google.com/file/d/1FqAhRXlcKqALUekX3OlcRsb4T64fAt9o/view?usp=sharing)

1. Download `CampusCash_2.0.0.apk` and open it on your Android device (`Android 7.0+` / `arm64-v8a`).
2. Because the APK is distributed directly rather than through the Google Play Store, Android may ask you to verify/scan the app or allow installs from unknown sources.
3. Once installed, open CampusCash and follow the built-in **English / தமிழ்** User Guide under **About & Guide**.

---

## 💻 Windows Desktop App — Installation Guide

- **Direct File:** [`CampusCash_1.0.0_x64-setup.exe`](./CampusCash_1.0.0_x64-setup.exe)
- **Google Drive Mirror:** [Download CampusCash EXE](https://drive.google.com/file/d/1jMoVaRvopdRmbvhN8gnSuwYu06JkoUS7/view?usp=drivesdk)

1. Download and run `CampusCash_1.0.0_x64-setup.exe`, then follow the installer steps.
2. **Windows SmartScreen Notice:** Windows may show *"Windows protected your PC"* because the installer is distributed independently without a commercial code-signing certificate.
   - Click **More info → Install anyway** if you trust the download, and always run your own security checks before installing.

---

## 🐛 Found a Bug?

Please open a GitHub Issue and include:
- **Device:** Android / Windows
- **Screen or Feature:**
- **What happened:**
- **Expected behavior:**
- **Screenshot or screen recording:** (if possible)

---

## 🛠️ Tech Stack & Development

- **Stack:** Tauri v2 (Rust shell + WebView), React, Vite, Recharts, Lucide Icons, `localStorage` persistence.
- **Windows Application:** Built using Antigravity AI and supporting tools.
- **Android Application:** Built from the CampusCash foundation using Antigravity AI, with the dedicated mobile UI/UX transformation carried out using OpenAI Codex.

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](./LICENSE) file for details.
