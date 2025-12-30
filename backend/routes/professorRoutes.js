const express = require('express');
const router = express.Router();
const {
  getDashboard,
  getModules,
  getModuleStudents,
  addGrade,
  getModuleGrades,
  uploadMaterial,
  createAssignment,
  getSubmissions,
  gradeSubmission,
  sendAnnouncement
} = require('../controllers/professorController');
const { protect } = require('../middleware/authMiddleware');
const { isProfessor } = require('../middleware/roleMiddleware');
const { uploadSingle, handleUploadError } = require('../middleware/uploadMiddleware');

router.use(protect);
router.use(isProfessor);

// Dashboard
router.get('/dashboard', getDashboard);

// Modules
router.get('/modules', getModules);

router.get('/modules/:moduleId/students', getModuleStudents);

// Grades
router.get('/modules/:moduleId/grades', getModuleGrades);
router.post('/grades', addGrade);

// Materials
router.post(
  '/materials',
  uploadSingle('material'),
  handleUploadError,
  uploadMaterial
);



// Announcements
router.post('/announcements', sendAnnouncement);

module.exports = router;