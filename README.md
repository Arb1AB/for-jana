
# 📱 For Jana 💖

A simple but powerful **meal planner & tracker app** built with **React + Capacitor + Android SDK**, designed to help organize daily meals, ingredients, and shopping lists.

---

## ✨ Features

* 🥗 **Meal Tracking**

  * Categorize meals by **Morning**, **Lunch**, and **Evening**.
  * Cook and uncook meals with a simple click.
  * Automatically saves cooking history with **date + time**.

* 🛒 **Shopping List**

  * Add missing ingredients to a shopping list.
  * Editable quantities & units (**g, ml, pcs**).
  * Confirm once ingredients are bought and auto-restock.

* 📅 **History & Logs**

  * Shows cooked meals grouped by **date**.
  * Supports viewing past months (October, November, etc.).

* 🌍 **Language Support**

  * English 🇬🇧
  * Македонски 🇲🇰

* ⚡ **Offline First**

  * All data stored in **localStorage** — works without internet.

* 📦 **Android APK Build**

  * Packaged via **Capacitor** to run natively on Android.
  * Can be installed directly on phones (tested on Samsung).

---

## 🛠️ Tech Stack

* **Frontend:** React + Framer Motion + custom UI components (RippleButton, Dropdown, etc.)
* **State & Storage:** LocalStorage, custom data store
* **Mobile Packaging:** Capacitor + Android SDK (Gradle build)
* **Languages:** JavaScript / JSX
* **Other:** GitHub for version control & collaboration

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone git@github.com:Arb1AB/for-jana.git
cd for-jana
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run in development

```bash
npm run start
```

This launches the React dev server at [http://localhost:3000](http://localhost:3000).

### 4️⃣ Build for production

```bash
npm run build
```

---

## 📱 Build APK for Android

### Setup

1. Install **Capacitor** and Android dependencies:

   ```bash
   npm install @capacitor/core @capacitor/cli @capacitor/android
   ```

2. Sync project:

   ```bash
   npx cap sync android
   ```

3. Build APK:

   ```bash
   cd android
   ./gradlew assembleDebug
   ```

The APK will be generated at:

```
/android/app/build/outputs/apk/debug/app-debug.apk
```

---

## 📂 Project Structure

```
for-jana/
│
├── src/                 # React source code
│   ├── components/      # Reusable UI (RippleButton, Dropdown, etc.)
│   ├── pages/           # Pages (Home, Meals, Ingredients)
│   ├── state/           # LocalStorage-based datastore
│   ├── i18n/            # Translations (EN, MK)
│   └── data/            # Preset meals & ingredients
│
├── android/             # Native Android project (Capacitor)
│   └── app/             # Contains Gradle build and APK output
│
├── public/              # Static assets (logo, icons, etc.)
├── package.json
└── README.md
```



## 👩‍💻 Contributing

Want to improve this project?

1. Fork the repo 🍴
2. Create a new branch:

   ```bash
   git checkout -b feature-name
   ```
3. Make your changes and commit:

   ```bash
   git commit -m "Added new feature"
   ```
4. Push the branch:

   ```bash
   git push origin feature-name
   ```
5. Create a Pull Request ✅

---

## 📜 License

This project is licensed under the **MIT License**.
You’re free to use, modify, and distribute with attribution.

---

## 💖 Credits

Made with ❤️ for **Jana** by [Arb1AB](https://github.com/Arb1AB).

---
