const express = require('express');
const router = express.Router();
const { chat, generateScenario, quizExplain } = require('../controllers/aiController');

router.post('/chat', chat);
router.post('/generate-scenario', generateScenario);
router.post('/quiz-explain', quizExplain);

module.exports = router;
