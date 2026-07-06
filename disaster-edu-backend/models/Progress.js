const mongoose = require('mongoose');

const ProgressSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    moduleCompleted: [{
        moduleId: String,
        score: Number,
        completedAt: {
            type: Date,
            default: Date.now
        }
    }],
    drillsParticipated: [{
        drillId: String,
        score: Number,
        timeTaken: String,
        completedAt: {
            type: Date,
            default: Date.now
        }
    }]
}, { timestamps: true });

module.exports = mongoose.model('Progress', ProgressSchema);
