const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema(
  {
    teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    standardText: {
      type: String,
      required: true,
    },
    learningProfile: {
      type: String,
      required: true, // e.g., 'ADHD', 'Dyslexia', 'Autism'
    },
    simplifiedPoints: [
      {
        type: String,
      },
    ],
    visualAidSuggestions: [
      {
        type: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Lesson', lessonSchema);
