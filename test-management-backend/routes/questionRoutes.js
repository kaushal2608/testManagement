const express = require('express');
const multer = require('multer');

const { getTestWithQuestionsController, addQuestionsController, bulkUploadQuestionController, deleteQuestionController } = require('../controllers/questionsController');
const authenticateToken = require('../middleware/authMiddleware');




const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.get('/tests/:testId/questions',authenticateToken, getTestWithQuestionsController); 
router.post('/tests/:testId/questions',authenticateToken, addQuestionsController); 
router.post('/tests/:testId/upload-csv',authenticateToken, upload.single('csvFile'), bulkUploadQuestionController); 
router.delete('/questions/:questionId',authenticateToken, deleteQuestionController); 


module.exports = router;