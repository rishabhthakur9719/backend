# LessonFlow AI Backend

A Node.js backend application for LessonFlow AI, providing API endpoints for user authentication, lesson management, and quiz functionality.

## Features

- User authentication with JWT tokens
- Lesson creation and management
- Quiz generation and management
- Integration with Google Generative AI for content generation
- MongoDB database with Mongoose ODM

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **AI Integration**: Google Generative AI
- **Development**: Nodemon for hot reloading

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Google AI API key (for AI features)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with the following variables:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/lessonflow
   JWT_SECRET=your_jwt_secret_key
   GOOGLE_AI_API_KEY=your_google_ai_api_key
   ```

4. Start MongoDB service (if running locally)

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

The server will start on the port specified in your `.env` file (default: 5000).

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Lessons
- `GET /api/lessons` - Get all lessons
- `POST /api/lessons` - Create a new lesson (protected)
- `GET /api/lessons/:id` - Get lesson by ID
- `PUT /api/lessons/:id` - Update lesson (protected)
- `DELETE /api/lessons/:id` - Delete lesson (protected)

### Quizzes
- `GET /api/quizzes` - Get all quizzes
- `POST /api/quizzes` - Create a new quiz (protected)
- `GET /api/quizzes/:id` - Get quiz by ID
- `PUT /api/quizzes/:id` - Update quiz (protected)
- `DELETE /api/quizzes/:id` - Delete quiz (protected)

## Project Structure

```
backend/
├── controllers/
│   ├── authController.js
│   └── lessonController.js
├── middleware/
│   └── auth.js
├── models/
│   ├── Lesson.js
│   ├── Quiz.js
│   └── User.js
├── routes/
│   ├── authRoutes.js
│   └── lessonRoutes.js
├── server.js
├── package.json
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.