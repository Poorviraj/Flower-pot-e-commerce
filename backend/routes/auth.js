const express = require('express');

const router = express.Router();

const {
    manualSignup,
    manualLogin,
    googleLogin
} = require('../controllers/Auth');


router.post('/signup',manualSignup);
router.post('/login',manualLogin);
router.post('/google',googleLogin);

module.exports = router;