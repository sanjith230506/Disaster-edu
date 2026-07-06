import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card';
import { Button } from '../components/Button';
import { ALERTS, MODULES } from '../mockData';
import { Play, TrendingUp, ShieldAlert, Award, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function StudentDashboard() {
    const navigate = useNavigate();

    const nextDrill = {
        title: 'Earthquake Evacuation',
        date: 'Oct 15, 2024',
        time: '10:00 AM'
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Welcome, Student</h1>
                    <p className="text-slate-500">Here's your disaster preparedness overview for today.</p>
                </div>
                <Button
                    variant="emergency"
                    onClick={() => navigate('/alerts')}
                    className="gap-2 shrink-0 shadow-lg shadow-red-500/30"
                >
                    <ShieldAlert className="h-5 w-5" />
                    Quick Emergency
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-blue-500 to-blue-600 border-none text-white">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-blue-100 font-medium mb-1">Preparedness Score</p>
                                <div className="flex items-baseline gap-2">
                                    <h3 className="text-4xl font-bold">0</h3>
                                    <span className="text-blue-100">/ 100</span>
                                </div>
                            </div>
                            <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">
                                <TrendingUp className="h-6 w-6 text-white" />
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-white/20">
                            <p className="text-sm text-blue-50 flex items-center gap-2">
                                <Award className="h-4 w-4" /> Start learning to increase your score!
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-1 md:col-span-2">
                    <CardHeader>
                        <CardTitle>Upcoming Drill</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                            <div className="h-14 w-14 rounded-xl bg-orange-100 text-orange-600 flex flex-col items-center justify-center font-bold">
                                <span className="text-xs uppercase">Oct</span>
                                <span className="text-lg leading-none">15</span>
                            </div>
                            <div>
                                <h4 className="font-semibold text-lg text-slate-800">{nextDrill.title}</h4>
                                <p className="text-slate-500 flex items-center gap-1.5 mt-1">
                                    <Clock className="h-4 w-4" /> {nextDrill.time}
                                </p>
                            </div>
                        </div>
                        <Button onClick={() => navigate('/drills')} className="w-full sm:w-auto gap-2">
                            <Play className="h-4 w-4" /> Start Pre-Drill Module
                        </Button>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-bold text-slate-800">Your Learning Paths</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {MODULES.map((module, index) => {
                            const Icon = module.icon;
                            return (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    key={module.id}
                                >
                                    <Card className="h-full flex flex-col cursor-pointer group hover:border-blue-200">
                                        <CardContent className="flex-1 p-5">
                                            <div className={`h-10 w-10 rounded-lg bg-${module.color}-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                                <Icon className={`h-5 w-5 text-${module.color}-600`} />
                                            </div>
                                            <h4 className="font-semibold mb-1 group-hover:text-primary transition-colors">{module.title}</h4>
                                            <p className="text-sm text-slate-500 line-clamp-2 mb-4">{module.description}</p>

                                            <div className="mt-auto">
                                                <div className="flex justify-between text-xs font-medium mb-1.5">
                                                    <span className="text-slate-600">{module.progress}% Complete</span>
                                                    <span className="text-slate-400">{module.modules} lessons</span>
                                                </div>
                                                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full ${module.progress === 100 ? 'bg-safe' : 'bg-primary'}`}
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

                <div>
                    <h2 className="text-xl font-bold text-slate-800 mb-6">Recent Alerts</h2>
                    <div className="space-y-4">
                        {ALERTS.slice(0, 3).map((alert) => {
                            const Icon = alert.icon;
                            return (
                                <Card key={alert.id} className="overflow-hidden border-l-4" style={{ borderLeftColor: `var(--color-${alert.color})` }}>
                                    <div className="p-4 flex gap-4">
                                        <div className={`mt-0.5 rounded-full p-2 bg-${alert.color}-100 text-${alert.color}-600 shrink-0 h-fit`}>
                                            <Icon className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-sm text-slate-900 leading-tight mb-1">{alert.title}</h4>
                                            <p className="text-xs text-slate-500 line-clamp-2">{alert.message}</p>
                                            <span className="text-[10px] font-medium text-slate-400 mt-2 block">{alert.time}</span>
                                        </div>
                                    </div>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
