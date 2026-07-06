import {
    Flame,
    Waves,
    Wind,
    MountainSnow,
    Building2,
    ShieldAlert
} from 'lucide-react';

export const ALERTS = [
    {
        id: 1,
        type: 'warning',
        title: 'Heavy Rainfall Warning',
        message: 'IMD forecasts heavy to very heavy rainfall in coastal regions over the next 48 hours. Stay indoors and avoid low-lying areas.',
        time: '2 hours ago',
        region: 'Coastal Districts',
        icon: Waves,
        color: 'amber'
    },
    {
        id: 2,
        type: 'emergency',
        title: 'Earthquake Drill Scheduled',
        message: 'Mandatory campus-wide earthquake evacuation drill tomorrow at 10:00 AM. Review the Drop, Cover, and Hold On modules.',
        time: '5 hours ago',
        region: 'Campus Wide',
        icon: Building2,
        color: 'red'
    },
    {
        id: 3,
        type: 'safe',
        title: 'Cyclone Amphan - All Clear',
        message: 'The cyclone has passed. Structural assessments of all school buildings have been completed. Classes resume Monday.',
        time: '1 day ago',
        region: 'Eastern States',
        icon: Wind,
        color: 'emerald'
    }
];

export const MODULES = [
    {
        id: 'm1',
        title: 'Earthquake Preparedness',
        description: 'Learn the life-saving Drop, Cover, and Hold On technique and how to identify safe zones.',
        icon: Building2,
        color: 'orange',
        progress: 0,
        duration: '15 mins',
        modules: 4
    },
    {
        id: 'm2',
        title: 'Flood Survival Guide',
        description: 'Understanding flood warnings, evacuation protocols, and water-borne disease prevention.',
        icon: Waves,
        color: 'blue',
        progress: 0,
        duration: '20 mins',
        modules: 5
    },
    {
        id: 'm3',
        title: 'Fire Safety & Evacuation',
        description: 'How to use extinguishers (PASS method), navigate smoke, and establish assembly points.',
        icon: Flame,
        color: 'red',
        progress: 0,
        duration: '25 mins',
        modules: 6
    },
    {
        id: 'm4',
        title: 'Cyclone Response',
        description: 'Securing loose objects, identifying safe rooms, and post-cyclone hazards.',
        icon: Wind,
        color: 'slate',
        progress: 0,
        duration: '15 mins',
        modules: 4
    }
];

export const EMERGENCY_CONTACTS = [
    { id: 1, name: 'National Emergency', number: '112', type: 'national', description: 'All-in-one emergency helpline' },
    { id: 2, name: 'NDMA Control Room', number: '1078', type: 'disaster', description: 'National Disaster Management Authority' },
    { id: 3, name: 'Fire Department', number: '101', type: 'fire', description: 'Local fire safety and rescue' },
    { id: 4, name: 'Ambulance', number: '102', type: 'medical', description: 'Medical emergencies' },
    { id: 5, name: 'Campus Security', number: '+91-800-555-0199', type: 'campus', description: 'Main gate security and emergency response' },
];
