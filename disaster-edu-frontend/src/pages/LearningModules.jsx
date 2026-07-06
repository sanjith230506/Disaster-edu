import React, { useState } from 'react';
import { Card, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { MODULES } from '../mockData';
import { BookOpen, PlayCircle, CheckCircle, Clock, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LearningModules() {
    const [selectedModule, setSelectedModule] = useState(null);
    const [activeLesson, setActiveLesson] = useState(null);

    const handleStartLesson = (lessonIndex) => {
        setActiveLesson(lessonIndex);
    };

    if (activeLesson !== null && selectedModule) {
        return (
            <div className="max-w-5xl mx-auto space-y-6">
                <Button variant="ghost" className="mb-4 text-slate-500 hover:text-primary transition-colors hover:bg-transparent p-0" onClick={() => setActiveLesson(null)}>
                    ← Back to {selectedModule.title} Overview
                </Button>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Video Player Section */}
                    <div className="lg:col-span-3 space-y-4">
                        <Card className="overflow-hidden border-none shadow-2xl bg-slate-900 aspect-video relative group">
                            {/* Simulated Video Content */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-black/60 to-transparent">
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="h-20 w-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center cursor-pointer hover:bg-white/20 transition-all border border-white/20"
                                >
                                    <PlayCircle className="h-10 w-10 text-white fill-white" />
                                </motion.div>
                                <div className="absolute bottom-6 left-6 right-6">
                                    <div className="flex items-center justify-between text-white text-xs font-bold mb-3 uppercase tracking-tighter">
                                        <span>Lesson {activeLesson + 1}: Fundamentals</span>
                                        <span>04:22 / 05:00</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: "0%" }}
                                            animate={{ width: "85%" }}
                                            transition={{ duration: 2 }}
                                            className="h-full bg-primary"
                                        />
                                    </div>
                                </div>
                            </div>
                        </Card>

                        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-900">1.{activeLesson + 1} Understanding {selectedModule.title}</h2>
                                    <p className="text-slate-500 mt-1">Institutional Safety Series • Module A</p>
                                </div>
                                <Button size="lg" className="shadow-lg shadow-primary/20 font-bold" onClick={() => setActiveLesson(null)}>
                                    Mark as Completed
                                </Button>
                            </div>
                            <div className="h-px bg-slate-50 my-6" />
                            <p className="text-slate-600 leading-relaxed">
                                This training video covers the critical protocols for <strong>{selectedModule.title}</strong>.
                                Watch carefully to understand the step-by-step response actions required by the institution.
                                Successful completion of this video is required to unlock the final assessment.
                            </p>
                        </div>
                    </div>

                    {/* Sidebar: Lesson List */}
                    <div className="space-y-4">
                        <h3 className="font-bold text-slate-800 uppercase tracking-widest text-xs px-2">Module Timeline</h3>
                        <div className="space-y-2">
                            {Array.from({ length: selectedModule.modules }).map((_, idx) => (
                                <div
                                    key={idx}
                                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${idx === activeLesson
                                            ? 'bg-primary/5 border-primary/20 ring-1 ring-primary/20'
                                            : 'bg-white border-slate-100 opacity-60 hover:opacity-100'
                                        }`}
                                    onClick={() => setActiveLesson(idx)}
                                >
                                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold ${idx === activeLesson ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'
                                        }`}>
                                        {idx + 1}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className={`text-sm font-bold truncate ${idx === activeLesson ? 'text-primary' : 'text-slate-700'}`}>
                                            Lesson {idx + 1}
                                        </p>
                                        <p className="text-[10px] text-slate-400 font-medium">5:00 MINS</p>
                                    </div>
                                    {idx < activeLesson && <CheckCircle className="h-4 w-4 text-safe" />}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (selectedModule) {
        const Icon = selectedModule.icon;
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
            >
                <Button variant="ghost" onClick={() => setSelectedModule(null)}>
                    ← Back to All Modules
                </Button>

                <Card className={`overflow-hidden border-t-4 border-${selectedModule.color}-500 bg-gradient-to-br from-white to-${selectedModule.color}-50`}>
                    <CardContent className="p-8">
                        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                            <div className={`h-24 w-24 rounded-2xl bg-${selectedModule.color}-100 flex items-center justify-center shadow-inner`}>
                                <Icon className={`h-12 w-12 text-${selectedModule.color}-600`} />
                            </div>
                            <div className="flex-1">
                                <h1 className="text-3xl font-bold text-slate-900 mb-2">{selectedModule.title}</h1>
                                <p className="text-lg text-slate-600 mb-4">{selectedModule.description}</p>
                                <div className="flex gap-4">
                                    <span className="flex items-center gap-1 text-sm font-medium text-slate-500 bg-white px-3 py-1 rounded-full shadow-sm">
                                        <Clock className="h-4 w-4" /> {selectedModule.duration}
                                    </span>
                                    <span className="flex items-center gap-1 text-sm font-medium text-slate-500 bg-white px-3 py-1 rounded-full shadow-sm">
                                        <BookOpen className="h-4 w-4" /> {selectedModule.modules} Lessons
                                    </span>
                                </div>
                            </div>
                            <div className="w-full md:w-48 text-right">
                                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Overall Progress</p>
                                <div className="flex items-center justify-end gap-3 mb-2">
                                    <span className="text-3xl font-bold text-slate-800">{selectedModule.progress}%</span>
                                </div>
                                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${selectedModule.progress === 100 ? 'bg-safe' : 'bg-primary'}`}
                                        style={{ width: `${selectedModule.progress}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="mt-8">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6">Course Content</h2>
                    <div className="space-y-4">
                        {Array.from({ length: selectedModule.modules }).map((_, index) => {
                            const isCompleted = index < Math.floor((selectedModule.progress / 100) * selectedModule.modules);
                            return (
                                <Card
                                    key={index}
                                    className={`group cursor-pointer hover:border-${selectedModule.color}-300 transition-all ${isCompleted ? 'bg-slate-50/50' : 'bg-white hover:shadow-md'}`}
                                    onClick={() => handleStartLesson(index)}
                                >
                                    <CardContent className="p-5 flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className={`h-10 w-10 rounded-full flex items-center justify-center ${isCompleted ? 'bg-emerald-100 text-emerald-600' : `bg-${selectedModule.color}-50 text-${selectedModule.color}-500`}`}>
                                                {isCompleted ? <CheckCircle className="h-5 w-5" /> : <PlayCircle className="h-5 w-5 ml-0.5" />}
                                            </div>
                                            <div>
                                                <h4 className={`font-semibold text-lg ${isCompleted ? 'text-slate-500' : 'text-slate-800 group-hover:text-primary transition-colors'}`}>
                                                    Lesson {index + 1}: {selectedModule.title.split(' ')[0]} Fundamentals
                                                </h4>
                                                <p className="text-sm text-slate-500 mt-0.5">Estimated time: 5 mins</p>
                                            </div>
                                        </div>
                                        <ChevronRight className={`h-5 w-5 text-slate-300 group-hover:text-${selectedModule.color}-500 transform group-hover:translate-x-1 transition-all`} />
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>
                </div>
            </motion.div>
        );
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Learning Library</h1>
                <p className="text-slate-500 mt-2 text-lg">Master essential disaster response skills through engaging, bite-sized modules.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MODULES.map((module, index) => {
                    const Icon = module.icon;
                    return (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            key={module.id}
                        >
                            <Card
                                className="h-full flex flex-col cursor-pointer group hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300"
                                onClick={() => setSelectedModule(module)}
                            >
                                <div className={`h-2 w-full bg-gradient-to-r from-${module.color}-400 to-${module.color}-600`} />
                                <CardContent className="flex-1 p-6 flex flex-col">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className={`h-14 w-14 rounded-2xl bg-${module.color}-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                                            <Icon className={`h-7 w-7 text-${module.color}-600`} />
                                        </div>
                                        <span className={`px-2.5 py-1 text-xs font-bold rounded-lg ${module.progress === 100 ? 'bg-safe/20 text-safe-hover' : 'bg-slate-100 text-slate-600'}`}>
                                            {module.progress === 100 ? 'COMPLETED' : `${module.modules} LESSONS`}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-primary transition-colors">{module.title}</h3>
                                    <p className="text-slate-500 line-clamp-2 mb-6 text-sm">{module.description}</p>

                                    <div className="mt-auto">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-sm font-semibold text-slate-700">{module.progress}% Complete</span>
                                            <span className="text-xs text-slate-400 flex items-center gap-1"><Clock className="h-3 w-3" /> {module.duration}</span>
                                        </div>
                                        <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
                                            <div
                                                className={`h-full rounded-full transition-all duration-1000 ease-out ${module.progress === 100 ? 'bg-safe' : 'bg-primary'}`}
                                                style={{ width: `${module.progress}%` }}
                                            />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
