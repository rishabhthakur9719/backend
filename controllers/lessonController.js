const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

exports.generateLesson = async (req, res) => {
  try {
    const { standardText, learningProfile, title } = req.body;

    if (!standardText || !learningProfile || !title) {
      return res.status(400).json({ message: 'Missing standardText, title, or learningProfile' });
    }

    // Construct the prompt based on the persona and needs
    const promptContext = `
      You are an expert Special Education Teacher making lessons accessible. 
      I will provide a standard lesson text and a specific student learning profile (${learningProfile}). 
      
      Generate a response strictly as a JSON object with this exact structure (no markdown formatting, just pure JSON text):
      {
        "simplifiedPoints": ["point 1", "point 2", "point 3"],
        "visualAidSuggestions": ["suggestion 1", "suggestion 2"],
        "quizQuestions": [
          {
            "question": "question text",
            "options": ["option A", "option B", "option C", "option D"],
            "correctAnswer": "exact text of correct option"
          }
        ]
      }
      
      Standard Lesson Text:
      "${standardText}"
    `;

    // Make request to Gemini
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: promptContext,
      config: {
        responseMimeType: 'application/json',
      }
    });

    const outputText = response.text;

    let generatedData;
    try {
      generatedData = JSON.parse(outputText);
    } catch (parseError) {
      console.error("Gemini returning malformed JSON: ", outputText);
      return res.status(500).json({ message: 'Failed to parse AI output', error: parseError.message });
    }

    // Attempt saving to MongoDB
    const Lesson = require('../models/Lesson');
    const Quiz = require('../models/Quiz');

    const newLesson = new Lesson({
      teacherId: req.user.id,
      title,
      standardText,
      learningProfile,
      simplifiedPoints: generatedData.simplifiedPoints || [],
      visualAidSuggestions: generatedData.visualAidSuggestions || [],
    });

    const savedLesson = await newLesson.save();

    if (generatedData.quizQuestions && generatedData.quizQuestions.length > 0) {
      const newQuiz = new Quiz({
        lessonId: savedLesson._id,
        learningProfile,
        questions: generatedData.quizQuestions,
      });
      await newQuiz.save();
    }

    res.status(201).json({
      message: 'Lesson generated successfully',
      lesson: savedLesson,
      quizData: generatedData.quizQuestions
    });

  } catch (error) {
    console.error('Gemini Generation Error:', error);
    res.status(500).json({ message: 'Server error generating lesson', error: error.message });
  }
};

exports.getStudentLessons = async (req, res) => {
  try {
    const Lesson = require('../models/Lesson');

    // In a full application, students might have specific assigned standard profiles. 
    // Here we'll fetch all lessons, or let the client filter by a passed profile query parameter
    const { profile } = req.query;

    let query = {};
    if (profile) query.learningProfile = profile;

    const lessons = await Lesson.find(query).sort({ createdAt: -1 });
    res.status(200).json(lessons);
  } catch (error) {
    console.error('Error fetching student lessons:', error);
    res.status(500).json({ message: 'Server error fetching lessons' });
  }
};

exports.getLessonById = async (req, res) => {
  try {
    const Lesson = require('../models/Lesson');
    const Quiz = require('../models/Quiz');

    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }

    // Get any associated quiz for this lesson
    const quiz = await Quiz.findOne({ lessonId: lesson._id });

    res.status(200).json({ lesson, quiz });
  } catch (error) {
    console.error('Error fetching lesson:', error);
    res.status(500).json({ message: 'Server error fetching lesson details' });
  }
};

exports.getTeacherLessons = async (req, res) => {
  try {
    const Lesson = require('../models/Lesson');
    const lessons = await Lesson.find({ teacherId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(lessons);
  } catch (error) {
    console.error('Error fetching teacher lessons:', error);
    res.status(500).json({ message: 'Server error fetching lessons' });
  }
};

exports.deleteLesson = async (req, res) => {
  try {
    const Lesson = require('../models/Lesson');
    const Quiz = require('../models/Quiz');

    const lesson = await Lesson.findOne({ _id: req.params.id, teacherId: req.user.id });
    
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found or unauthorized' });
    }

    // Delete associated quiz
    await Quiz.deleteMany({ lessonId: lesson._id });
    
    // Delete lesson
    await Lesson.findByIdAndDelete(lesson._id);

    res.status(200).json({ message: 'Lesson and associated quizzes deleted successfully' });
  } catch (error) {
    console.error('Error deleting lesson:', error);
    res.status(500).json({ message: 'Server error deleting lesson' });
  }
};
