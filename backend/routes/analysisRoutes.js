const express = require('express');
const router = express.Router();
const multer = require('multer');
const { analyzeResume, analyzeResumeText } = require('../controllers/analysisController');

// ফাইল আপলোডের জন্য Multer কনফিগারেশন
const upload = multer({ dest: 'uploads/' });

// ১. ফাইল আপলোডের জন্য রুট (http://localhost:5000/api/analyze)
router.post('/analyze', upload.single('resume'), analyzeResume);

// ২. টেক্সট পেস্ট করার জন্য রুট (http://localhost:5000/api/analyze-text)
router.post('/analyze-text', analyzeResumeText);

module.exports = router;