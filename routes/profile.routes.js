const router = require('express').Router();
const auth = require('../middleware/auth.middleware');
const upload = require('../config/multer');
const {
    updateProfile,
    uploadDocument,
}  = require('../controllers/profile.controller');

router.put('/update', auth, updateProfile);
router.post('/upload', auth, upload.single('file'), uploadDocument);


module.exports = router;