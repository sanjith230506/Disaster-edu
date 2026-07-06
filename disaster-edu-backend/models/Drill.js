const mongoose = require('mongoose');

const DrillSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['fire', 'earthquake', 'flood', 'medical'],
        required: true
    },
    description: {
        type: String
    },
    difficulty: {
        type: String,
        enum: ['easy', 'medium', 'hard'],
        default: 'medium'
    },
    scenarios: [{
        context: String,
        options: [{
            text: String,
            isCorrect: Boolean,
            feedback: String
        }]
    }]
}, { timestamps: true });

module.exports = mongoose.model('Drill', DrillSchema);
