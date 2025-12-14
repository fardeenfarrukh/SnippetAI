# SnippetAI – Code Snippet Manager with AI Auto‑Tagging

A modern web application designed to help developers organize, search, and manage their code snippets with ease. SnippetAI leverages AI‑powered auto‑tagging to automatically categorize snippets, making them easier to find and reuse across projects. It combines a clean UI, powerful search, and Firebase integration to deliver a developer‑friendly experience.

## Application Screenshot
![Application Screenshot](app-screenshot.png)  
*(**Note:** Replace the link above with a screenshot of your running application.)*

---

## ✨ Key Features

* **AI Auto‑Tagging**: Automatically generates relevant tags for each snippet based on its content and language.
* **Search & Filter**: Quickly locate snippets by title, description, language, or tags.
* **Stats Dashboard**: Visual breakdown of snippets by language and tag usage using interactive charts.
* **CRUD Operations**: Create, edit, update, and delete snippets with a streamlined workflow.
* **Import/Export**: Backup or restore snippets in JSON/CSV format for portability.
* **User Authentication**: Firebase Authentication with support for guest mode and persistent sessions.
* **Dark/Light Mode**: Theme toggle with preference saved locally.
* **Responsive UI**: Built with Tailwind CSS for a seamless experience across desktop and mobile.

---

## 🚀 Tech Stack

* **Frontend**: React, TypeScript, Vite, Tailwind CSS  
* **Backend & Database**: Firebase (Authentication, Firestore, Hosting)  
* **AI Services**: Custom tagging logic integrated with snippet editor  
* **Visualization**: Recharts for stats and graphs  
* **Local Development**: Node.js, npm  

---

## 🛠️ Local Setup & Installation

Follow these steps to run the project locally.

### Prerequisites

- Node.js (LTS recommended)
- npm (comes with Node.js)
- A Firebase project (free tier works fine)

### 1. Clone the Repository

First, clone this project to your local machine:

```bash
git clone https://github.com/your-username/snippet-ai.git
cd snippet-ai
```

### 2. Install Dependencies

Install all the necessary project libraries using npm:

```bash
npm install
```

### 3. Firebase Setup

This project uses Firebase for authentication, database, and hosting.

**a. Create a Firebase Project:**
- Go to the Firebase Console.
- Click "Add project" and follow the setup instructions.

**b. Register a Web App:**
- In your Firebase project dashboard, click the web icon (`</>`) to add a web app.
- Copy the `firebaseConfig` object provided.

**c. Update Firebase Config:**
- In the project code, open `services/firebase.ts`.
- Replace the placeholder `firebaseConfig` with the one from your Firebase project.

**d. Enable Authentication:**
- In Firebase Console → Authentication, enable Email/Password and optionally Anonymous login.

**e. Create Firestore Database:**
- In Firebase Console → Firestore Database, click "Create database".
- Start in test mode for development.

### 4. Run the Application

You are now ready to start the local development server:

```bash
npm run dev
```

### 5. Build & Deploy

Build the project for production:

```bash
npm run build
```

Deploy to Firebase Hosting:

```bash
firebase deploy
```

---
## Usage

1. **Sign Up/Log In** – Authenticate with Firebase or continue as a guest.
2. **Create Snippets** – Add new snippets with title, description, code, and language.
3. **AI Auto‑Tagging** – Let the system generate tags automatically, or add your own.
4. **Search & Filter** – Use the search bar to quickly find snippets.
5. **View Stats** – Check the dashboard for insights into snippet distribution.
6. **Import/Export** – Backup your snippets to JSON/CSV or restore from a file.
7. **Theme Toggle** – Switch between dark and light mode.




