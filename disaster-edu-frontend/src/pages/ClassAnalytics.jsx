import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { Download, Users, TrendingUp, AlertTriangle, UserCheck } from 'lucide-react';
import { Button } from '../components/Button';

const performanceData = [
    { name: 'Week 1', participation: 45, score: 60 },
    { name: 'Week 2', participation: 60, score: 68 },
    { name: 'Week 3', participation: 85, score: 82 },
    { name: 'Week 4', participation: 92, score: 88 },
];

const topicMastery = [
    { subject: 'Earthquake', mastery: 85 },
    { subject: 'Fire', mastery: 65 },
    { subject: 'Flood', mastery: 45 },
    { subject: 'Medical', mastery: 70 },
];

export default function ClassAnalytics() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Class Analytics</h1>
                    <p className="text-slate-500">In-depth view of your students' preparedness and module completion.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="gap-2">
                        <Download className="h-4 w-4" /> Export CSV
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { title: 'Total Students', value: '34', icon: Users, color: 'text-primary', bg: 'bg-primary/10' },
                    { title: 'Average Score', value: '82%', icon: TrendingUp, color: 'text-safe', bg: 'bg-safe/10' },
                    { title: 'Modules Done', value: '142', icon: UserCheck, color: 'text-sage-600', bg: 'bg-slate-100' },
                    { title: 'At Risk', value: '3', icon: AlertTriangle, color: 'text-emergency', bg: 'bg-emergency/10' },
                ].map((stat, i) => (
                    <Card key={i}>
                        <CardContent className="p-5 flex items-center gap-4">
                            <div className={`h-12 w-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center shrink-0`}>
                                <stat.icon className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500">{stat.title}</p>
                                <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="flex flex-col h-[400px]">
                    <CardHeader>
                        <CardTitle>Class Preparedness Growth</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 p-0 pb-6 pr-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={performanceData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                                <defs>
                                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} domain={[0, 100]} />
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                <Area type="monotone" dataKey="score" stroke="var(--color-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="flex flex-col h-[400px]">
                    <CardHeader>
                        <CardTitle>Mastery by Disaster Type</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 p-0 pb-6 pr-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart layout="vertical" data={topicMastery} margin={{ top: 20, right: 30, left: 40, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                                <XAxis type="number" axisLine={false} tickLine={false} domain={[0, 100]} />
                                <YAxis dataKey="subject" type="category" axisLine={false} tickLine={false} />
                                <Tooltip cursor={{ fill: '#F1F5F9' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                <Bar dataKey="mastery" fill="var(--color-safe)" radius={[0, 4, 4, 0]} barSize={32} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Needs Immediate Attention</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-200">
                                    <th className="pb-3 px-4 font-semibold text-slate-500 text-sm">Student Name</th>
                                    <th className="pb-3 px-4 font-semibold text-slate-500 text-sm">ID Number</th>
                                    <th className="pb-3 px-4 font-semibold text-slate-500 text-sm text-right">Preparedness</th>
                                    <th className="pb-3 px-4 font-semibold text-slate-500 text-sm text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    { name: 'Karan Sharma', id: '94821', score: 32 },
                                    { name: 'Priya Patel', id: '94829', score: 45 },
                                    { name: 'Rahul Verma', id: '94815', score: 48 },
                                ].map((student, i) => (
                                    <tr key={i} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors">
                                        <td className="py-4 px-4 font-medium text-slate-900">{student.name}</td>
                                        <td className="py-4 px-4 text-slate-500">{student.id}</td>
                                        <td className="py-4 px-4 text-right">
                                            <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emergency/10 text-emergency">
                                                {student.score}%
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 text-center">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="h-8 text-xs font-semibold"
                                                onClick={() => alert(`Priority drill assigned to ${student.name} (${student.id})! Notification sent.`)}
                                            >
                                                Assign Drill
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
