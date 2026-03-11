const express = require('express');
const router = express.Router();
const lessonController = require('../controllers/lessonController');
const { auth, authorizeRoles } = require('../middleware/auth');

router.post('/generate-lesson', auth, authorizeRoles('teacher'), lessonController.generateLesson);
router.get('/student-lessons', auth, authorizeRoles('student', 'teacher'), lessonController.getStudentLessons);

router.get('/teacher-lessons', auth, authorizeRoles('teacher'), lessonController.getTeacherLessons);
router.delete('/:id', auth, authorizeRoles('teacher'), lessonController.deleteLesson);

// NEW: specific lesson fetch
router.get('/:id', auth, authorizeRoles('student', 'teacher'), lessonController.getLessonById);

module.exports = router;
