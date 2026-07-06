const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

// @desc    General AI chat for disaster preparedness Q&A
// @route   POST /api/ai/chat
// @access  Public
const chat = async (req, res) => {
    const { message, history } = req.body;
    if (!message) return res.status(400).json({ message: 'Message is required' });

    const systemContext = `You are DisasterEdu AI, an expert assistant for a school disaster preparedness education platform used by students in India. 
Your role is to help students and teachers understand disaster safety, emergency protocols, evacuation procedures, first aid, and disaster management.
Keep responses clear, concise, and student-friendly. Use bullet points where helpful. 
Always prioritize safety. If asked about something unrelated to disaster preparedness or education, politely redirect to your area of expertise.
When relevant, mention Indian context (NDMA, IMD, local emergency numbers like 112, 101, 102).`;

    try {
        const chatHistory = (history || []).map(h => ({
            role: h.role,
            parts: [{ text: h.text }]
        }));

        const chat = model.startChat({
            history: [
                { role: 'user', parts: [{ text: systemContext }] },
                { role: 'model', parts: [{ text: 'Understood! I am DisasterEdu AI, ready to help students and teachers with disaster preparedness, emergency protocols, and safety education. How can I assist you today?' }] },
                ...chatHistory
            ]
        });

        const result = await chat.sendMessage(message);
        const text = result.response.text();
        res.json({ reply: text });
    } catch (error) {
        console.warn('Gemini API failed, using Mock AI fallback for chat.');
        
        const userInput = message.toLowerCase();
        let reply = "I'm currently running in offline mode, but remember: safety first! Always have an emergency kit ready and know your local evacuation routes.";
        
        if (userInput.includes('earthquake')) {
            reply = "During an earthquake: DROP to the ground, take COVER under a sturdy desk or table, and HOLD ON until the shaking stops. Stay away from windows.";
        } else if (userInput.includes('fire')) {
            reply = "In case of a fire: Pull the fire alarm, evacuate immediately using the stairs (never the elevator), and call emergency services (101 in India).";
        } else if (userInput.includes('flood')) {
            reply = "During a flood: Move to higher ground immediately. Do not walk, swim, or drive through flood waters. Turn off utilities at the main switches.";
        } else if (userInput.includes('cyclone') || userInput.includes('hurricane')) {
            reply = "For a cyclone: Stay indoors, away from windows. Keep your emergency kit handy and listen to official weather updates via battery-operated radio.";
        }
        
        res.json({ reply: `[Mock AI] ${reply}` });
    }
};

// @desc    Generate a dynamic drill scenario using AI
// @route   POST /api/ai/generate-scenario
// @access  Public
const generateScenario = async (req, res) => {
    const { disasterType } = req.body;
    const type = disasterType || 'random';

    const prompt = `Generate a realistic school emergency drill scenario${type !== 'random' ? ` about a ${type}` : ''} for Indian school students.

Return ONLY a valid JSON object with this exact structure (no markdown, no extra text):
{
  "id": 99,
  "title": "Short scenario title (5-8 words)",
  "description": "2-3 sentence vivid description of the emergency situation from a student's perspective",
  "options": [
    { "id": "a", "text": "First choice action (1-2 sentences)", "isCorrect": false, "feedback": "Why this is wrong (1-2 sentences)" },
    { "id": "b", "text": "Second choice action (1-2 sentences)", "isCorrect": true, "feedback": "Why this is the correct, life-saving action (1-2 sentences)" },
    { "id": "c", "text": "Third choice action (1-2 sentences)", "isCorrect": false, "feedback": "Why this is wrong (1-2 sentences)" }
  ]
}

The scenario should be educational, realistic, and appropriate for school students aged 12-18. Make the correct answer genuinely the safest option. Shuffle which option (a, b, or c) is correct randomly.`;

    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text().trim();

        // Strip markdown code blocks if present
        const cleaned = text.replace(/^```json\n?/, '').replace(/\n?```$/, '').trim();

        let scenario;
        try {
            scenario = JSON.parse(cleaned);
        } catch (parseErr) {
            console.error('JSON parse error, raw text:', text);
            return res.status(500).json({ message: 'AI returned invalid JSON. Please try again.' });
        }

        res.json({ scenario });
    } catch (error) {
        console.warn('Gemini API failed, using Mock AI fallback for scenario.');
        
        const mockScenario = {
          "id": 999,
          "title": "Chemical Spill in Science Lab",
          "description": "During a chemistry practical, a large beaker containing a noxious chemical shatters on the floor. Fumes are quickly spreading across the classroom.",
          "options": [
            { "id": "a", "text": "Quickly grab some paper towels to clean up the spill before the teacher sees.", "isCorrect": false, "feedback": "Never attempt to clean up unknown chemicals. The fumes could be toxic and you lack protective gear." },
            { "id": "b", "text": "Alert the teacher immediately, hold your breath, and evacuate the room calmly.", "isCorrect": true, "feedback": "Correct! Alerting an adult and evacuating to avoid inhaling toxic fumes is the safest response." },
            { "id": "c", "text": "Open all the windows in the classroom and stay inside until it airs out.", "isCorrect": false, "feedback": "Opening windows might help, but staying inside the contaminated room exposes you to dangerous fumes." }
          ]
        };
        
        res.json({ scenario: mockScenario });
    }
};

// @desc    Explain a quiz answer in depth using AI
// @route   POST /api/ai/quiz-explain
// @access  Public
const quizExplain = async (req, res) => {
    const { question, correctAnswer, userAnswer, isCorrect } = req.body;
    if (!question || !correctAnswer) {
        return res.status(400).json({ message: 'Question and correct answer are required' });
    }

    const prompt = `A student is learning disaster preparedness through a quiz. Here are the details:

Question: "${question}"
Correct Answer: "${correctAnswer}"
Student's Answer: "${userAnswer || correctAnswer}"
Student was ${isCorrect ? 'CORRECT' : 'INCORRECT'}.

Provide a detailed, encouraging, and educational explanation (3-5 sentences) for a school student that:
1. Explains WHY the correct answer is the safest/best choice
2. If incorrect, gently explains why their choice could be dangerous
3. Gives a memorable tip or real-world fact to help them remember

Keep the tone warm, supportive, and educational. Use simple language appropriate for students aged 12-18.`;

    try {
        const result = await model.generateContent(prompt);
        const explanation = result.response.text();
        res.json({ explanation });
    } catch (error) {
        console.warn('Gemini API failed, using Mock AI fallback for quiz explanation.');
        
        let explanation = "";
        if (isCorrect) {
            explanation = "[Mock AI] Spot on! Your choice was the safest option. In any emergency, staying calm and following the designated safety protocols is crucial.";
        } else {
            explanation = `[Mock AI] Not quite. While your answer might seem okay, the correct action is "${correctAnswer}". Remember to always prioritize standard safety guidelines over risky shortcuts!`;
        }
        
        res.json({ explanation });
    }
};

module.exports = { chat, generateScenario, quizExplain };
