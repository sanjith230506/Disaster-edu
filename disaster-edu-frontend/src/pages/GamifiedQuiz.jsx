import React, { useState } from 'react';
import { Card, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { Trophy, Star, Zap, CheckCircle2, XCircle, ChevronRight, Award, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const QUIZ_QUESTIONS = [
    {
        id: 1,
        question: "During an earthquake, if you are indoors, you should immediately:",
        options: [
            { text: "Run outside as fast as possible", correct: false },
            { text: "Drop, Cover under a sturdy table, and Hold on", correct: true },
            { text: "Stand in a doorway", correct: false },
            { text: "Get into an elevator", correct: false }
        ],
        explanation: "Running outside or using elevators is very dangerous during an earthquake due to falling debris or power outages. The safest action is Drop, Cover, and Hold On."
    },
    {
        id: 2,
        question: "What does the 'PASS' method for fire extinguishers stand for?",
        options: [
            { text: "Pull, Aim, Squeeze, Sweep", correct: true },
            { text: "Push, Assess, Spray, Stop", correct: false },
            { text: "Point, Alert, Squeeze, Save", correct: false },
            { text: "Pull, Assemble, Secure, Spray", correct: false }
        ],
        explanation: "PASS is the standard procedure to operate a fire extinguisher: Pull the pin, Aim low at the base of the fire, Squeeze the lever, Sweep from side to side."
    },
    {
        id: 3,
        question: "If authorities issue a Flood Evacuation order for your area, you should:",
        options: [
            { text: "Wait until you see water entering your street", correct: false },
            { text: "Gather essentials and leave immediately via safe routes", correct: true },
            { text: "Move your belongings to the roof and stay there", correct: false },
            { text: "Try to drive through flooded roads to escape faster", correct: false }
        ],
        explanation: "Never ignore evacuation orders or attempt to drive through floodwaters. Collect your emergency kit and leave immediately using designated safe routes."
    },
    {
        id: 4,
        question: "When caught in a thunderstorm while outside, what is the safest posture?",
        options: [
            { text: "Lie completely flat on the ground", correct: false },
            { text: "Stand near the tallest tree to stay dry", correct: false },
            { text: "Crouch low with weight on the balls of your feet", correct: true },
            { text: "Hold onto a metal fence for stability", correct: false }
        ],
        explanation: "Crouch low minimizing your contact with the ground to reduce lightning strike risk. Never lie flat or stand near tall objects like trees."
    }
];

export default function GamifiedQuiz() {
    const [quizState, setQuizState] = useState('start'); // start, playing, result
    const [currentQIndex, setCurrentQIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [xp, setXp] = useState(1250); // Mock starting XP
    const [streak, setStreak] = useState(0);
    const [aiExplanation, setAiExplanation] = useState(null);
    const [isExplaining, setIsExplaining] = useState(false);

    const startQuiz = () => {
        setQuizState('playing');
        setCurrentQIndex(0);
        setScore(0);
        setSelectedAnswer(null);
        setStreak(0);
        setAiExplanation(null);
    };

    const fetchAIExplanation = async () => {
        const q = QUIZ_QUESTIONS[currentQIndex];
        const correctOption = q.options.find(o => o.correct);
        const userOption = selectedAnswer !== null ? q.options[selectedAnswer] : correctOption;
        setIsExplaining(true);
        setAiExplanation(null);
        try {
            const res = await fetch('/api/ai/quiz-explain', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    question: q.question,
                    correctAnswer: correctOption.text,
                    userAnswer: userOption.text,
                    isCorrect: userOption.correct,
                }),
            });
            const data = await res.json();
            if (!res.ok) {
                const errorDetail = data.error && data.error.includes('429') ? 'API Quota Exceeded. Please check your Gemini API key.' : data.message;
                throw new Error(errorDetail);
            }
            setAiExplanation(data.explanation);
        } catch (err) {
            setAiExplanation(`⚠️ AI Error: ${err.message}`);
        } finally {
            setIsExplaining(false);
        }
    };

    const handleAnswer = (index) => {
        if (selectedAnswer !== null) return; // Prevent double clicks

        setSelectedAnswer(index);
        const isCorrect = QUIZ_QUESTIONS[currentQIndex].options[index].correct;

        if (isCorrect) {
            setScore(score + 1);
            setStreak(streak + 1);
            setXp(xp + 50 + (streak * 10)); // Bonus XP for streaks
        } else {
            setStreak(0);
        }
    };

    const nextQuestion = () => {
        if (currentQIndex < QUIZ_QUESTIONS.length - 1) {
            setCurrentQIndex(currentQIndex + 1);
            setSelectedAnswer(null);
            setAiExplanation(null);
        } else {
            setQuizState('result');
        }
    };

    const currentQuestion = QUIZ_QUESTIONS[currentQIndex];

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-12">
            {/* Header / Top Bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white">
                        <Trophy className="h-6 w-6" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-slate-900">Quiz Arena</h1>
                        <p className="text-sm text-slate-500 font-medium">Test your knowledge, earn XP</p>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="text-center">
                        <div className="flex items-center gap-1.5 text-orange-500 font-bold justify-center">
                            <Zap className="h-5 w-5 fill-current" />
                            <span className="text-lg">{streak}</span>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Streak</span>
                    </div>
                    <div className="h-8 w-px bg-slate-200" />
                    <div className="text-center">
                        <div className="flex items-center gap-1.5 text-indigo-600 font-bold justify-center">
                            <Star className="h-5 w-5 fill-current" />
                            <span className="text-lg">{xp}</span>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total XP</span>
                    </div>
                </div>
            </div>

            {quizState === 'start' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8">
                    <Card className="overflow-hidden border-2 border-indigo-100">
                        <div className="h-48 bg-gradient-to-br from-indigo-500 via-purple-500 to-indigo-700 flex flex-col items-center justify-center text-white relative overflow-hidden">
                            {/* Decorative background elements */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl" />
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full blur-2xl" />

                            <Trophy className="h-16 w-16 mb-4 relative z-10" />
                            <h2 className="text-3xl font-bold relative z-10">Daily Challenge</h2>
                        </div>
                        <CardContent className="p-8 text-center bg-white relative">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-6 py-2 rounded-full border border-slate-100 shadow-md font-bold text-indigo-600 flex items-center gap-2">
                                <Award className="h-5 w-5" /> 200 XP REWARD
                            </div>
                            <p className="text-slate-600 text-lg mb-8 mt-6 max-w-lg mx-auto">
                                Put your disaster preparedness knowledge to the test. Answer fast, maintain your streak, and climb the leaderboard!
                            </p>
                            <div className="grid grid-cols-3 gap-4 mb-8 max-w-md mx-auto">
                                <div className="p-4 bg-slate-50 rounded-xl">
                                    <div className="text-2xl font-black text-slate-800">{QUIZ_QUESTIONS.length}</div>
                                    <div className="text-xs font-bold text-slate-400 uppercase">Questions</div>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-xl">
                                    <div className="text-2xl font-black text-slate-800">5m</div>
                                    <div className="text-xs font-bold text-slate-400 uppercase">Est. Time</div>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-xl">
                                    <div className="text-2xl font-black text-slate-800">+50</div>
                                    <div className="text-xs font-bold text-slate-400 uppercase">XP/Ans</div>
                                </div>
                            </div>
                            <Button size="lg" className="w-full max-w-sm text-lg py-4 shadow-xl shadow-indigo-500/30" onClick={startQuiz}>
                                Start Challenge Now
                            </Button>
                        </CardContent>
                    </Card>
                </motion.div>
            )}

            {quizState === 'playing' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
                    <div className="lg:col-span-2">
                        <Card className="border-2 border-indigo-100 shadow-xl shadow-indigo-900/5">
                            <CardContent className="p-8">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm font-bold tracking-wider">
                                        QUESTION {currentQIndex + 1} OF {QUIZ_QUESTIONS.length}
                                    </span>
                                </div>

                                <h3 className="text-2xl font-bold text-slate-900 mb-8 leading-relaxed">
                                    {currentQuestion.question}
                                </h3>

                                <div className="space-y-4">
                                    {currentQuestion.options.map((option, index) => {
                                        const isSelected = selectedAnswer === index;
                                        const showCorrect = selectedAnswer !== null && option.correct;
                                        const showWrong = isSelected && !option.correct;

                                        let btnClass = "border-2 border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50 text-slate-700";

                                        if (showCorrect) {
                                            btnClass = "border-2 border-emerald-500 bg-emerald-50 text-emerald-800 shadow-md shadow-emerald-500/20";
                                        } else if (showWrong) {
                                            btnClass = "border-2 border-red-500 bg-red-50 text-red-800";
                                        } else if (selectedAnswer !== null) {
                                            btnClass = "border-2 border-slate-100 bg-slate-50 text-slate-400 opacity-60";
                                        }

                                        return (
                                            <button
                                                key={index}
                                                onClick={() => handleAnswer(index)}
                                                disabled={selectedAnswer !== null}
                                                className={`w-full text-left p-5 rounded-2xl transition-all duration-200 flex items-center justify-between group ${btnClass}`}
                                            >
                                                <span className="text-lg font-medium pr-4">{option.text}</span>
                                                {showCorrect && <CheckCircle2 className="h-6 w-6 text-emerald-500 shrink-0" />}
                                                {showWrong && <XCircle className="h-6 w-6 text-red-500 shrink-0" />}
                                                {!showCorrect && !showWrong && selectedAnswer === null && (
                                                    <div className="h-6 w-6 rounded-full border-2 border-slate-300 group-hover:border-indigo-400 flex items-center justify-center shrink-0" />
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>

                                <AnimatePresence>
                                    {selectedAnswer !== null && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                            animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                                                <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                                                    Explanation
                                                </h4>
                                                <p className="text-slate-600">
                                                    {currentQuestion.explanation}
                                                </p>
                                            </div>

                                            {/* AI Explanation Section */}
                                            <div className="mt-3">
                                                {!aiExplanation && (
                                                    <button
                                                        id="ai-explain-btn"
                                                        onClick={fetchAIExplanation}
                                                        disabled={isExplaining}
                                                        className="flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800 border border-indigo-200 hover:border-indigo-400 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-all"
                                                    >
                                                        {isExplaining
                                                            ? <><Loader2 className="h-4 w-4 animate-spin" /> Getting AI Explanation...</>
                                                            : <><Sparkles className="h-4 w-4" /> 🤖 Explain with AI</>}
                                                    </button>
                                                )}
                                                <AnimatePresence>
                                                    {aiExplanation && (
                                                        <motion.div
                                                            initial={{ opacity: 0, y: 8 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            className="p-4 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200"
                                                        >
                                                            <div className="flex items-center gap-2 mb-2">
                                                                <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                                                                    <Sparkles className="h-3.5 w-3.5 text-white" />
                                                                </div>
                                                                <span className="text-sm font-bold text-indigo-700">AI Deep Explanation</span>
                                                            </div>
                                                            <p className="text-slate-700 text-sm leading-relaxed">{aiExplanation}</p>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>

                                            <div className="mt-6 flex justify-end">
                                                <Button size="lg" onClick={nextQuestion} className="gap-2 shrink-0 shadow-lg shadow-indigo-500/30">
                                                    {currentQIndex === QUIZ_QUESTIONS.length - 1 ? 'See Final Results' : 'Next Question'} <ChevronRight className="h-5 w-5" />
                                                </Button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="hidden lg:block space-y-6">
                        <Card>
                            <CardContent className="p-6">
                                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                                    <Award className="h-5 w-5 text-indigo-500" /> Progress Tracker
                                </h3>
                                <div className="space-y-3">
                                    {QUIZ_QUESTIONS.map((_, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <div className={`
                                                flex items-center justify-center h-8 w-8 rounded-full text-sm font-bold border-2
                                                ${i < currentQIndex ? 'border-indigo-500 bg-indigo-500 text-white' :
                                                    i === currentQIndex ? 'border-indigo-500 bg-indigo-50 text-indigo-600' :
                                                        'border-slate-200 bg-white text-slate-400'}
                                            `}>
                                                {i < currentQIndex ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
                                            </div>
                                            <span className={`text-sm font-medium ${i <= currentQIndex ? 'text-slate-700' : 'text-slate-400'}`}>
                                                Question {i + 1}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            )}

            {quizState === 'result' && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md mx-auto mt-12">
                    <Card className="text-center overflow-hidden border-2 border-indigo-100 shadow-2xl shadow-indigo-900/10">
                        <div className="h-32 bg-indigo-600 relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay" />
                        </div>
                        <CardContent className="px-8 pb-10 relative">
                            <div className="h-24 w-24 bg-white rounded-full border-4 border-white shadow-xl flex items-center justify-center mx-auto -mt-12 relative z-10 mb-6">
                                <Trophy className="h-12 w-12 text-yellow-500" />
                            </div>

                            <h2 className="text-3xl font-black text-slate-900 mb-2">Challenge Complete!</h2>
                            <p className="text-slate-500 mb-8 font-medium">Here's how you performed today:</p>

                            <div className="bg-slate-50 rounded-2xl p-6 mb-8 border border-slate-100">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-slate-500 font-bold uppercase tracking-wider text-sm">Final Score</span>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-black text-indigo-600">{score}</span>
                                        <span className="text-lg font-bold text-slate-400">/ {QUIZ_QUESTIONS.length}</span>
                                    </div>
                                </div>

                                <div className="h-px w-full bg-slate-200 my-4" />

                                <div className="flex justify-between items-center">
                                    <span className="text-slate-500 font-bold uppercase tracking-wider text-sm flex items-center gap-2">
                                        XP Earned
                                    </span>
                                    <span className="text-xl font-black text-emerald-500 flex items-center gap-1">
                                        +{score * 50} <Star className="h-4 w-4 fill-current" />
                                    </span>
                                </div>
                            </div>

                            <Button size="lg" className="w-full text-lg shadow-lg shadow-indigo-500/20" onClick={startQuiz}>
                                Play Again
                            </Button>
                        </CardContent>
                    </Card>
                </motion.div>
            )}
        </div>
    );
}
