const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    questions : {
        type: String,
        required: true
    },
    options : [ {
        type : String,
        required : true
    } ],
    answers : {
        type : Number,
        required : true
    }
})

const Question = mongoose.model('Question', questionSchema);
module.exports = Question;