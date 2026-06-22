# The Daily Harvest

A modern TypeScript-based shopping website built with React and Vite.

## 🚀 Getting Started

New to web development? No problem! This guide walks you through every step. Just follow along in order.

### Prerequisites

Before you start, you'll need **Node.js** installed on your computer. Node.js lets you run JavaScript tools (like this project) outside of a web browser. It also includes **npm**, the tool we'll use to download the project's building blocks.

1. **Check if you already have Node.js.** Open a terminal (on Windows: search for "PowerShell" in the Start menu; on Mac: open "Terminal") and type:
   ```bash
   node --version
   ```
   - If you see a version number like `v18.17.0` or higher, you're all set — skip to Installation.
   - If you see an error or "command not found", continue to the next step.

2. **Install Node.js (if needed).** Go to [nodejs.org](https://nodejs.org), download the **LTS** version (the recommended one for most users), and run the installer. Accept the default options. When it finishes, **close and reopen your terminal**, then run `node --version` again to confirm it worked.

> 💡 **What is a terminal?** It's a text-based way to give your computer commands. You type a command, press Enter, and it runs. Don't worry — you'll only need to copy and paste the commands below.

### Installation

Follow these steps one at a time. After typing each command, press **Enter** and wait for it to finish before moving on.

1. **Open this project's folder in the terminal.** This tells the terminal where the app's files live:
   ```bash
   cd eCommApp
   ```
   (`cd` means "change directory" — it moves you into the `eCommApp` folder.)

2. **Download the project's dependencies.** This reads the project's shopping list (`package.json`) and downloads all the code libraries the app needs. It may take a minute or two, and that's normal:
   ```bash
   npm install
   ```
   When it's done, you'll see a new `node_modules` folder appear — that's where the downloaded libraries are stored. You only need to do this once.

3. **Start the app.** This launches a local development server on your own computer:
   ```bash
   npm run dev
   ```
   Leave this terminal window open and running while you use the app. To stop the server later, click the terminal and press **Ctrl + C**.

4. **View the app in your browser.** Open your web browser (Chrome, Edge, Firefox, etc.) and go to:
   ```
   http://localhost:3000
   ```
   You should now see **The Daily Harvest** store. 🎉

### ✅ Troubleshooting

- **"`npm` is not recognized" / "command not found"** — Node.js isn't installed correctly, or you need to close and reopen your terminal after installing it. See the Prerequisites step above.
- **"Port 3000 is already in use"** — Another program (or a previous run of this app) is using that address. Stop the other process, or Vite may offer a different port — just use the URL it prints in the terminal.
- **The browser shows "This site can't be reached"** — Make sure the `npm run dev` terminal is still open and running. The app only works while that command is active.
- **`npm install` fails** — Check that you're connected to the internet, then run `npm install` again.

## 📁 Project Structure

```
eCommApp/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable React components
│   ├── types/          # TypeScript type definitions
│   ├── utils/          # Utility functions
│   ├── App.tsx         # Main App component
│   ├── App.css         # App styles
│   ├── main.tsx        # Application entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── package.json        # Project dependencies
├── tsconfig.json       # TypeScript configuration
├── vite.config.ts      # Vite configuration
└── README.md          # This file
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
