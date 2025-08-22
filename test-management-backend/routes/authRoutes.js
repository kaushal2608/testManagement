

const express = require('express');
const { registerController, loginController } = require('../controllers/authController');


const router = express.Router();

router.post('/admin/register', registerController); 
router.post('/admin/login', loginController);  


module.exports = router;