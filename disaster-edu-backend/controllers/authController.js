const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Generate JWT
const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET || 'fallback_secret', {
        expiresIn: '30d',
    });
};

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    const { name, idNumber, password, role, classSection } = req.body;

    if (!name || !idNumber || !password) {
        return res.status(400).json({ message: 'Please add all fields' });
    }

    try {
        // Check if user exists
        const userExists = await User.findOne({ idNumber });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = await User.create({
            name,
            idNumber,
            role: role || 'student',
            classSection,
            password: hashedPassword,
        });

        if (user) {
            res.status(201).json({
                _id: user.id,
                name: user.name,
                idNumber: user.idNumber,
                role: user.role,
                classSection: user.classSection,
                token: generateToken(user._id, user.role),
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    const { idNumber, password, role } = req.body;

    // Dev mock login — works even if MongoDB is not connected
    // WARNING: REMOVE FOR PRODUCTION
    if (process.env.NODE_ENV !== 'production' && password === 'mock123') {
        console.log('✅ Mock login used (DB may not be connected)');
        return res.json({
            _id: 'mock_id_999',
            name: role === 'teacher' ? 'Mock Teacher' : role === 'admin' ? 'Mock Admin' : 'Mock Student',
            idNumber: idNumber || '94827',
            role: role || 'student',
            token: generateToken('mock_id_999', role || 'student'),
        });
    }

    try {
        let user = null;
        try {
            // Find user by idNumber
            user = await User.findOne({ idNumber });
        } catch (dbError) {
            console.warn('⚠️  DB not connected:', dbError.message);
            return res.status(503).json({ message: 'Database not connected. Use password "mock123" for dev login.' });
        }

        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // If client requests a specific role, verify it matches
        if (role && user.role !== role) {
            return res.status(401).json({ message: 'Invalid role for this ID number' });
        }

        res.json({
            _id: user.id,
            name: user.name,
            idNumber: user.idNumber,
            role: user.role,
            classSection: user.classSection,
            token: generateToken(user._id, user.role),
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get user data
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getMe,
};
