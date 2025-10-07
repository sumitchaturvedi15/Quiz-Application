const express = require('express');
const { getQuestions, submitAnswers, setQuestions } = require('../controllers/questionController');
const quizRouter = express.Router();

quizRouter.get('/questions', getQuestions);
quizRouter.post('/submit', submitAnswers);
quizRouter.post('/addQuestion', setQuestions)

module.exports = quizRouter;