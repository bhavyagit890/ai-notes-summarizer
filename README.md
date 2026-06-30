# 📝 AI Notes Summarizer

An AI-powered Notes Summarizer built using **React**, **Node.js**, **Express**, and **Google Gemini API**. The application allows users to paste study notes, generate concise AI summaries, and automatically create quizzes for quick revision.

---

## 🚀 Features

- 🤖 AI-powered notes summarization
- 📝 AI-generated quiz from notes
- 📋 Copy summary with one click
- 🔢 Character counter
- 📖 Word counter
- ⚡ Fast and responsive interface
- 🎨 Clean dark-themed UI

---

## 🛠️ Tech Stack

### Frontend
- React.js
- CSS

### Backend
- Node.js
- Express.js

### AI
- Google Gemini API

---

## 📸 Screenshots

### 🏠 Home

![Home](screenshots/home.png)

---

### 📄 AI Summary Generation

![Summary](screenshots/summary.png)

---

### ❓ Quiz Generation

![Quiz](screenshots/quiz.png)

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/bhavyagit890/ai-notes-summarizer.git
```

---

### 2. Navigate into the project

```bash
cd ai-notes-summarizer
```

---

### 3. Install frontend dependencies

```bash
npm install
```

---

### 4. Install backend dependencies

```bash
cd Backend
npm install
```

---

### 5. Create a `.env` file inside the Backend folder

```env
GEMINI_API_KEY=YOUR_API_KEY
```

Get your API key from:

https://aistudio.google.com/

---

### 6. Start the backend server

```bash
node server.js
```

---

### 7. Start the frontend

Open another terminal.

```bash
npm run dev
```

---

## 📂 Project Structure

```
AI Notes Summarizer
│
├── Backend
│   ├── controllers
│   ├── routes
│   ├── services
│   ├── server.js
│   └── .env
│
├── src
│   ├── components
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── screenshots
│   ├── home.png
│   ├── summary.png
│   └── quiz.png
│
├── README.md
└── package.json
```

---

## 📌 How It Works

1. Paste your notes into the text area.
2. Click **Summarize** to generate an AI-powered summary.
3. Click **Generate Quiz** to create revision questions.
4. Copy the generated summary using the **Copy Summary** button.

---

## 🌟 Future Improvements

- Multiple Choice Questions (MCQs) with options
- PDF upload support
- Download summary as PDF
- Authentication
- History of summaries
- Mobile responsive UI
- Deploy on Vercel and Render

---

## 👩‍💻 Author

**Bhavya Tiwari**

GitHub: https://github.com/bhavyagit890

LinkedIn: https://www.linkedin.com/in/bhavya-tiwari-29a970330

---

## ⭐ If you like this project

Give this repository a ⭐ on GitHub!