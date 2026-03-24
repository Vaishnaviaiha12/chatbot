# Career Guidance Chatbot

A simple Node.js and static frontend chatbot project for career path guidance.

## Features

- Profile input (interests, skills, values)
- Rule-based career role matching
- Chat endpoint for requests
- Minimal UI with chat display

## Setup

1. Open terminal in project root:
   - `cd c:\Users\palak\OneDrive\Desktop\project`
2. Install dependencies:
   - `npm install`
3. Run server:
   - `npm start`
4. Open `http://localhost:3000` in browser.

## Usage

1. Fill all profile fields and click **Save Profile**.
2. Ask things like:
   - `suggest roles`
   - `resources`
   - `skills to learn`

## Extending

- Add more career entries in `data/careerPaths.json`.
- Integrate OpenAI or Azure LLM in `server.js` for richer answers.
- Store user profiles in a DB (MongoDB, Postgres).
- Add authentication and persistent tracking.
