const Question = require('../models/Questions');

const getQuestions = async (req, res) => {
    try {
        const questions = await Question.find({}, "-answers");
        res.json(questions);
    } catch (err) {
        console.error("Error fetching questions:", err);
        res.status(500).json({ error: "Server error" });
    }
};

const submitAnswers = async (req, res) => {
    try {
        const answers = req.body.answers;
        if (!answers || !Array.isArray(answers)) {
            return res.status(400).json({ error: "Invalid answers format" });
        }

        const ids = answers.map(a => a.id);
        const questions = await Question.find({ _id: { $in: ids } });

        let score = 0;

        questions.forEach(q => {
            const userAns = answers.find(a => a.id === q._id.toString());
            if (userAns && userAns.selected !== null && userAns.selected === q.answers) {
                score++;
            }
        });

        res.json({ score, total: answers.length });
    } catch (err) {
        console.error("Error submitting quiz:", err);
        res.status(500).json({ error: "Server error" });
    }
};

const setQuestions = async (req, res) => {
    try {
        const questions = req.body.questions;
        if (!questions || !Array.isArray(questions)) {
            return res.status(400).json({ error: "Invalid questions format" });
        }

        const addQuestion = await Question.insertMany(questions);
        res.json({ message: "Questions added successfully", count: addQuestion.length });
    } catch (err) {
        console.error("Seeding error:", err);
        res.status(500).json({ error: "Server error" });
    }
};

module.exports = { getQuestions, submitAnswers, setQuestions };
