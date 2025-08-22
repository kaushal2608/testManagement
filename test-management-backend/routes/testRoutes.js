const express = require('express');
const { createTestController, getTestController, deleteTestController } = require('../controllers/testController');



const router = express.Router();

router.post('/tests', createTestController); 
router.get('/tests', getTestController); 
router.delete('/tests/:testId', deleteTestController); 


module.exports = router;