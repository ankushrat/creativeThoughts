const router = require('express').Router();
const authController = require('../controllers/auth.controller');
const { body } = require('express-validator');
// router.post('/register',
//     body('full_name').notEmpty().withMessage('Full name is required'),
//     body('email').isEmail().withMessage('Valid email is required'),
//     body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
//     body('phone').notEmpty().withMessage('Phone number is required'),
//     authController.signup);
router.post('/signup', authController.signup);

router.post('/login', authController.login);
module.exports = router;