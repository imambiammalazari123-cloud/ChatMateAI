# ChatMate AI

**Your Smart Conversation Assistant** — a simple web-based chatbot that sends user questions to Google's Gemini model through a server-side API.

## Features
- Clean, responsive chat interface
- AI-generated answers using Gemini
- Server-side API key handling (the key is not placed in browser code)
- Helpful error messages when the API is not configured

## Tech stack
- HTML, CSS and JavaScript
- Node.js and Express
- Google Gemini API

## Run locally
1. Install Node.js.
2. Download/clone this repository.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Add your own Gemini API key to `.env` as `GEMINI_API_KEY=...`.
6. Run `npm start`.
7. Open `http://localhost:3000`.

**Never commit your `.env` file or share your API key.** The `.gitignore` file excludes it.

## Project status
This is a starter implementation. It must be configured with a valid Gemini API key and tested before it can be described as a working live AI demo.

## Hackathon submission
- Repository: add your public GitHub repository URL here.
- Demo video: add a link only after recording a real demo.
- Pitch deck: add a link only after creating the presentation.
- Live demo: add a link only after deploying and testing the app.

## Responsible use
AI responses may be inaccurate. Verify important information and do not enter private or sensitive data.
