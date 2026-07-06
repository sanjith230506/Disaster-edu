import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { Flame, Clock, AlertTriangle, CheckCircle, XCircle, Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const STATIC_SCENARIOS = [
    {
        id: 1,
        title: 'Fire in the Chemistry Lab',
        description: 'You are in the classroom when the fire alarm starts ringing. You can smell smoke coming from the corridor leading to the chemistry lab.',
        options: [
            { id: 'a', text: 'Grab your backpack and run out as fast as possible.', isCorrect: false, feedback: 'Never stop to collect belongings. Running can cause panic and push others.' },
            { id: 'b', text: 'Leave belongings, stay low to the ground, and proceed to the nearest exit.', isCorrect: true, feedback: 'Correct! Smoke rises, so staying low reduces inhalation. Leaving belongings ensures quick evacuation.' },
            { id: 'c', text: 'Wait for the teacher to finish packing their bag.', isCorrect: false, feedback: 'Evacuate immediately upon hearing the alarm.' }
        ]
    },
    {
        id: 2,
        title: 'Blocked Designated Exit',
        description: 'You are crawling low towards the main stairwell, but it is filled with thick black smoke.',
        options: [
            { id: 'a', text: 'Hold your breath and run through the smoke.', isCorrect: false, feedback: 'Never enter thick smoke. Toxic gases can incapacitate you in seconds.' },
            { id: 'b', text: 'Turn around and find the secondary emergency exit.', isCorrect: true, feedback: 'Correct! Always know at least two ways out of a building.' },
            { id: 'c', text: 'Hide in the nearest classroom and wait for rescue.', isCorrect: false, feedback: 'Hiding is a last resort. Always try to find an alternative exit first.' }
        ]
    }
];

const DISASTER_TYPES = ['fire', 'earthquake', 'flood', 'cyclone', 'chemical spill', 'random'];

export default function VirtualDrill() {
    const [scenarios, setScenarios] = useState(STATIC_SCENARIOS);
    const [currentScenario, setCurrentScenario] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isFinished, setIsFinished] = useState(false);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [isTimerRunning, setIsTimerRunning] = useState(true);
    const [isGenerating, setIsGenerating] = useState(false);
    const [aiError, setAiError] = useState(null);
    const [selectedDisasterType, setSelectedDisasterType] = useState('random');
    const [aiScenarioUsed, setAiScenarioUsed] = useState(false);

    useEffect(() => {
        if (timeLeft > 0 && isTimerRunning) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else if (timeLeft === 0 && !selectedOption && isTimerRunning) {
            handleTimeOut();
        }
    }, [timeLeft, isTimerRunning, selectedOption]);

    const handleTimeOut = () => {
        setIsTimerRunning(false);
        setSelectedOption({ id: 'timeout', isCorrect: false, feedback: 'You took too long to react. In an emergency, quick decision-making is critical.' });
    };

    const handleSelection = (option) => {
        setIsTimerRunning(false);
        setSelectedOption(option);
        if (option.isCorrect) setScore(score + 1);
    };

    const nextScenario = () => {
        if (currentScenario < scenarios.length - 1) {
            setCurrentScenario(currentScenario + 1);
            setSelectedOption(null);
            setTimeLeft(30);
            setIsTimerRunning(true);
        } else {
            setIsFinished(true);
        }
    };

    const generateAIScenario = async () => {
        setIsGenerating(true);
        setAiError(null);
        try {
            const res = await fetch('/api/ai/generate-scenario', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ disasterType: selectedDisasterType }),
            });
            const data = await res.json();
            if (!res.ok) {
                const errorDetail = data.error && data.error.includes('429') ? 'API Quota Exceeded. Please check your Gemini API key.' : data.message;
                throw new Error(errorDetail);
            }

            const newScenario = { ...data.scenario, id: Date.now() };
            // Insert the AI scenario right after the current one
            const newScenarios = [...scenarios];
            newScenarios.splice(currentScenario + 1, 0, newScenario);
            setScenarios(newScenarios);
            setAiScenarioUsed(true);
        } catch (err) {
            setAiError(`⚠️ AI Error: ${err.message}`);
        } finally {
            setIsGenerating(false);
        }
    };

    const restartDrill = () => {
        setScenarios(STATIC_SCENARIOS);
        setCurrentScenario(0);
        setSelectedOption(null);
        setIsFinished(false);
        setScore(0);
        setTimeLeft(30);
        setIsTimerRunning(true);
        setAiScenarioUsed(false);
        setAiError(null);
    };

    const scenario = scenarios[currentScenario];

    if (isFinished) {
        return (
            <div className="max-w-2xl mx-auto mt-10">
                <Card className="text-center py-12">
                    <CardContent className="flex flex-col items-center">
                        <div className="h-24 w-24 bg-safe/10 rounded-full flex items-center justify-center mb-6">
                            <CheckCircle className="h-12 w-12 text-safe" />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-800 mb-2">Drill Completed!</h2>
                        <p className="text-slate-500 mb-6">
                            {aiScenarioUsed ? 'You tackled both static and AI-generated scenarios.' : 'You handled the scenarios well.'}
                        </p>

                        <div className="bg-slate-50 rounded-2xl p-6 w-full max-w-sm mb-8">
                            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Final Score</p>
                            <div className="flex justify-center items-end gap-2">
                                <span className="text-5xl font-bold text-primary">{score}</span>
                                <span className="text-xl text-slate-400 mb-1">/ {scenarios.length}</span>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <Button variant="outline" onClick={restartDrill}>Retry Drill</Button>
                            <Button onClick={() => window.history.back()}>Return to Dashboard</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
                        <Flame className="text-emergency" /> Emergency Drill Simulator
                    </h1>
                    <p className="text-slate-500 mt-1">Scenario {currentScenario + 1} of {scenarios.length}</p>
                </div>

                <div className="flex items-center gap-3">
                    {/* AI Scenario Generator */}
                    {!selectedOption && (
                        <div className="flex items-center gap-2">
                            <select
                                value={selectedDisasterType}
                                onChange={(e) => setSelectedDisasterType(e.target.value)}
                                className="text-sm border border-slate-200 rounded-lg px-2 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                                id="disaster-type-select"
                            >
                                {DISASTER_TYPES.map(t => (
                                    <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
                                ))}
                            </select>
                            <Button
                                variant="outline"
                                onClick={generateAIScenario}
                                disabled={isGenerating}
                                id="generate-ai-scenario-btn"
                                className="flex items-center gap-2 border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                            >
                                {isGenerating
                                    ? <><Loader2 className="h-4 w-4 animate-spin" /> Generating...</>
                                    : <><Sparkles className="h-4 w-4" /> Add AI Scenario</>}
                            </Button>
                        </div>
                    )}

                    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${timeLeft <= 5 ? 'border-emergency bg-emergency/10 text-emergency' : 'border-slate-200 bg-white text-slate-700'}`}>
                        <Clock className="h-5 w-5" />
                        <span className="font-bold text-xl w-8 text-center">{timeLeft}s</span>
                    </div>
                </div>
            </div>

            {/* AI Error */}
            <AnimatePresence>
                {aiError && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-700 text-sm flex items-center justify-between"
                    >
                        <span>⚠️ {aiError}</span>
                        <button onClick={() => setAiError(null)} className="text-red-400 hover:text-red-600"><XCircle className="h-4 w-4" /></button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* AI Scenario Badge */}
            {scenario.id === scenarios[currentScenario]?.id && scenario.id > 10 && (
                <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-200 px-3 py-1.5 rounded-lg w-fit">
                    <Sparkles className="h-3.5 w-3.5" /> AI-Generated Scenario
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                <div className="md:col-span-2">
                    <Card className="h-full bg-slate-900 text-white overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10" />
                        <div className="h-48 md:h-full bg-[url('https://images.unsplash.com/photo-1541888087525-0599a071c599?q=80&w=600&h=800&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity" />

                        <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="bg-emergency/20 text-emergency-hover px-2.5 py-1 rounded border border-emergency/30 text-xs font-bold tracking-wider uppercase">Active Crisis</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2">{scenario.title}</h3>
                            <p className="text-slate-300 text-sm leading-relaxed">{scenario.description}</p>
                        </div>
                    </Card>
                </div>

                <div className="md:col-span-3 space-y-4">
                    <h3 className="font-semibold text-lg text-slate-800 mb-4">What do you do next?</h3>

                    <AnimatePresence mode="wait">
                        {!selectedOption ? (
                            <motion.div
                                key="options"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-3"
                            >
                                {scenario.options.map((option, idx) => (
                                    <button
                                        key={option.id}
                                        onClick={() => handleSelection(option)}
                                        className="w-full text-left p-4 rounded-xl border-2 border-slate-100 bg-white hover:border-primary hover:bg-slate-50 transition-all group flex items-start gap-4"
                                    >
                                        <div className="h-8 w-8 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center font-bold shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                                            {String.fromCharCode(65 + idx)}
                                        </div>
                                        <span className="text-slate-700 font-medium pt-1">{option.text}</span>
                                    </button>
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="feedback"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="h-full"
                            >
                                <Card className={`h-full border-2 ${selectedOption.isCorrect ? 'border-safe bg-safe/5' : 'border-emergency bg-emergency/5'}`}>
                                    <CardContent className="h-full flex flex-col items-center justify-center text-center p-8">
                                        {selectedOption.isCorrect ? (
                                            <CheckCircle className="h-16 w-16 text-safe mb-4" />
                                        ) : (
                                            <XCircle className="h-16 w-16 text-emergency mb-4" />
                                        )}

                                        <h3 className={`text-xl font-bold mb-2 ${selectedOption.isCorrect ? 'text-emerald-700' : 'text-red-700'}`}>
                                            {selectedOption.isCorrect ? 'Correct Decision!' : 'Incorrect Decision'}
                                        </h3>

                                        <p className="text-slate-700 mb-8">{selectedOption.feedback}</p>

                                        <Button onClick={nextScenario} size="lg" className="w-full max-w-xs">
                                            {currentScenario < scenarios.length - 1 ? 'Next Scenario' : 'Finish Drill'}
                                        </Button>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
