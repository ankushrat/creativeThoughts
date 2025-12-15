const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth.middleware');
const multer = require('multer');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/members');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage });

const { addMember } = require('../controllers/member.controller');


router.use((req, res, next) => {
    console.log('MEMBER ROUTE HIT');
    next();
});

router.post('/add', auth, upload.single('image'), addMember);

module.exports = router;

