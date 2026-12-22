
# InterviewIQ.AI – AI-Powered Interview Preparation Platform

InterviewIQ.AI is a full-stack AI-powered mock interview platform designed to help students and job seekers improve their technical knowledge, communication skills, and interview confidence through personalized interview experiences.

## Features

- User authentication and authorization
- AI-powered resume analysis
- Automatic extraction of technical skills and projects
- Role-based interview question generation
- Experience-based interview customization
- Smart voice-based interviews
- Adaptive interview difficulty
- AI-generated feedback and performance evaluation
- Interview history tracking
- Credit-based interview system
- Responsive and user-friendly interface

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- Firebase

### Backend
- Node.js
- Express.js
- RESTful APIs
- JWT Authentication

### Database
- MongoDB Atlas
- Mongoose

### AI Integration
- OpenRouter API
- AI-powered question generation
- Resume analysis and performance evaluation

### Development Tools
- Git and GitHub
- Visual Studio Code
- npm

## System Architecture

React Frontend
      |
      | REST APIs
      |
Express.js Backend
      |
      |---- MongoDB Atlas
      |
      |---- OpenRouter AI API
      |
      |---- PDF Resume Processing

## Project Structure

    AI-Interview-Preparation/
    ├── client/
    │   ├── src/
    │   ├── public/
    │   └── package.json
    ├── server/
    │   ├── config/
    │   ├── controllers/
    │   ├── middlewares/
    │   ├── models/
    │   ├── public/
    │   ├── routes/
    │   ├── services/
    │   ├── index.js
    │   └── package.json
    ├── .gitignore
    └── README.md

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- MongoDB Atlas account
- OpenRouter API key

### 1. Clone the Repository

    git clone <repository-url>
    cd AI-Interview-Preparation

### 2. Backend Setup

    cd server
    npm install

Create a `.env` file inside the server directory:

    PORT=8000
    MONGODB_URL=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret
    OPENROUTER_API_KEY=your_openrouter_api_key

Start the backend:

    npm run dev

Backend URL: http://localhost:8000

### 3. Frontend Setup

Open a separate terminal from the project root:

    cd client
    npm install

Create a `.env` file inside the client directory:

    VITE_FIREBASE_APIKEY=your_firebase_api_key

Start the frontend:

    npm run dev

Frontend URL: http://localhost:5173

## How It Works

1. The user registers or logs into the platform.
2. The user selects a job role and experience level.
3. The uploaded resume is analyzed using AI.
4. Personalized interview questions are generated.
5. The user participates in a mock interview.
6. AI evaluates the responses and generates feedback.
7. Interview records can be accessed through interview history.

## Security

- Environment variables for sensitive credentials
- JWT-based authentication
- Private credentials excluded from version control
- Separation of frontend and backend

## Future Enhancements

- Advanced interview performance analytics
- Support for additional interview categories
- Multilingual interview support
- Personalized learning recommendations
- Enhanced speech and communication analysis

## Project Status

Local development completed. Public deployment and security review are in progress.

## Author

**Tanushree Nanda**

B.Tech – Computer Science and Engineering

KIIT University
