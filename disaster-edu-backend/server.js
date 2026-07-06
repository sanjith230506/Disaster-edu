require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api', require('./routes/apiRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Disaster Edu API is running' });
});

// Database Connection - With graceful fallback if MongoDB isn't installed locally
mongoose.set('bufferCommands', false); // Fail fast if DB not connected
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/disaster-edu')
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch((err) => {
        console.warn('⚠️  Could not connect to MongoDB. Is the database running?');
        console.warn('⚠️  The API will still run, but authentication will use the mock fallback for testing.');
    });

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

setInterval(() => {
    // Keep alive
}, 1000 * 60 * 60);
