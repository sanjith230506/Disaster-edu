import React from 'react';
import { ShieldAlert, Users, BookOpen, Clock } from 'lucide-react';
import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
            <nav className="fixed top-0 w-full glass z-50 px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="bg-emergency p-2 rounded-lg shadow-sm">
                        <ShieldAlert className="text-white h-6 w-6" />
                    </div>
                    <span className="font-bold text-xl tracking-tight text-slate-900">Disaster<span className="text-emergency">Edu</span></span>
                </div>
                <div className="flex gap-4">
                    <Link to="/login">
                        <Button variant="ghost">Log in</Button>
                    </Link>
                    <Link to="/login">
                        <Button className="hidden sm:flex shadow-lg shadow-primary/30">Get Started</Button>
                    </Link>
                </div>
            </nav>

            <main className="flex-1 pt-32 pb-16 px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Hero Section */}
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="bg-safe/10 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase mb-6 inline-block border border-safe/20">
                                Building a Resilient India
                            </span>
                        </motion.div>
                        <motion.h1
                            className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            Preparedness is the <br className="hidden md:block" /> difference between <br className="hidden md:block" /> panic and <span className="text-emergency relative inline-block">
                                survival.
                                <svg className="absolute w-full h-8 -bottom-3 left-0 text-emergency opacity-30" viewBox="0 0 200 20" preserveAspectRatio="none">
                                    <path d="M0 15C50 -5 150 -5 200 15" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
                                </svg>
                            </span>
                        </motion.h1>
                        <motion.p
                            className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            Empowering schools and colleges with interactive disaster education modules, virtual drills, and real-time emergency preparedness dashboards.
                        </motion.p>
                        <motion.div
                            className="flex justify-center flex-col sm:flex-row gap-4"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <Link to="/login" className="w-full sm:w-auto block">
                                <Button size="lg" className="w-full font-bold shadow-xl shadow-primary/30 hover:-translate-y-1 transition-transform">
                                    Enter Platform
                                </Button>
                            </Link>
                            <a href="https://ndma.gov.in" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto block">
                                <Button size="lg" variant="outline" className="w-full font-bold bg-white text-slate-800 border-2">
                                    View NDMA Guidelines
                                </Button>
                            </a>
                        </motion.div>
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Virtual Simulation Drills',
                                desc: 'Experience dynamic, scenario-based drills for earthquakes, fires, and floods. Make split-second decisions safely.',
                                icon: Clock,
                                color: 'blue'
                            },
                            {
                                title: 'Gamified Learning',
                                desc: 'Bite-sized visual modules with interactive quizzes and leaderboards to keep students engaged in safety education.',
                                icon: BookOpen,
                                color: 'emerald'
                            },
                            {
                                title: 'Admin Analytics',
                                desc: 'Institutional dashboards to track drill participation, class preparedness scores, and manage regional alerts.',
                                icon: Users,
                                color: 'amber'
                            }
                        ].map((feat, idx) => (
                            <motion.div
                                key={feat.title}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + (idx * 0.1) }}
                            >
                                <Card className="h-full border-0 shadow-lg shadow-slate-200/50 bg-white/60 backdrop-blur-sm group hover:-translate-y-2 transition-transform duration-300">
                                    <CardContent className="p-8">
                                        <div className={`h-14 w-14 rounded-2xl bg-${feat.color}-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
                                            <feat.icon className={`h-7 w-7 text-${feat.color}-600`} />
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-800 mb-3">{feat.title}</h3>
                                        <p className="text-slate-600 leading-relaxed">{feat.desc}</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>

            <footer className="bg-slate-900 text-slate-400 py-8 text-center border-t border-slate-800 mt-20">
                <p className="text-sm">Developed as part of Disaster Risk Reduction in Education Policies. Not an official government app.</p>
            </footer>
        </div>
    );
}
