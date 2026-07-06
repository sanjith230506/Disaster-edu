// @desc    Get all drills
// @route   GET /api/drills
// @access  Private
const getDrills = async (req, res) => {
    // Currently returning mock data to serve the frontend faster
    res.status(200).json([
        {
            id: 'd1',
            title: 'Earthquake Evacuation',
            type: 'earthquake',
            duration: '5 mins',
            difficulty: 'Medium',
            participants: 124,
            status: 'active'
        },
        {
            id: 'd2',
            title: 'Chemical Spill Response',
            type: 'medical',
            duration: '10 mins',
            difficulty: 'Hard',
            participants: 89,
            status: 'upcoming'
        }
    ]);
};

// @desc    Get all modules
// @route   GET /api/modules
// @access  Private
const getModules = async (req, res) => {
    res.status(200).json([
        {
            id: 'm1',
            title: 'Earthquake Preparedness',
            description: 'Learn the life-saving Drop, Cover, and Hold On technique.',
            color: 'orange',
            progress: 0,
            duration: '15 mins',
            modules: 4
        },
        {
            id: 'm2',
            title: 'Flood Survival Guide',
            description: 'Understanding flood warnings, evacuation protocols.',
            color: 'blue',
            progress: 0,
            duration: '20 mins',
            modules: 5
        }
    ]);
};

// @desc    Get all alerts
// @route   GET /api/alerts
// @access  Public
const getAlerts = async (req, res) => {
    res.status(200).json([
        {
            id: 'a1',
            title: 'Tsunami Warning Issued',
            message: 'Coastal areas please evacuate immediately to higher ground.',
            severity: 'critical',
            time: '10 mins ago',
            region: 'Coastal Districts'
        },
        {
            id: 'a2',
            title: 'Heavy Rainfall Alert',
            message: 'Expect severe waterlogging in urban zones for the next 48 hours.',
            severity: 'high',
            time: '1 hour ago',
            region: 'Metro City'
        }
    ]);
};

// @desc    Get all emergency contacts
// @route   GET /api/contacts
// @access  Public
const getContacts = async (req, res) => {
    res.status(200).json([
        { id: '1', name: 'National Emergency Response', number: '112', type: 'general' },
        { id: '2', name: 'Ambulance', number: '108', type: 'medical' },
        { id: '3', name: 'Fire Brigade', number: '101', type: 'fire' },
        { id: '4', name: 'Police', number: '100', type: 'security' },
        { id: '5', name: 'Disaster Management Helpline', number: '1078', type: 'disaster' }
    ]);
};

module.exports = {
    getDrills,
    getModules,
    getAlerts,
    getContacts
};
