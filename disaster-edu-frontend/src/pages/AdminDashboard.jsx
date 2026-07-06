import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card';
import { Button } from '../components/Button';
import { ShieldAlert, Users, CheckCircle, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const drillData = [
    { name: 'Jan', participation: 0, avgScore: 0 },
    { name: 'Feb', participation: 0, avgScore: 0 },
    { name: 'Mar', participation: 0, avgScore: 0 },
    { name: 'Apr', participation: 0, avgScore: 0 },
    { name: 'May', participation: 0, avgScore: 0 },
];

export default function AdminDashboard() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Institution Control Center</h1>
                    <p className="text-slate-500">Overview of campus safety and preparedness metrics.</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <Button variant="outline" className="flex-1 md:flex-none">Download Report</Button>
                    <Button variant="emergency" className="flex-1 md:flex-none gap-2">
                        <AlertTriangle className="h-5 w-5" /> Sub-District Alert
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { title: 'Global Readiness', value: '0%', icon: ShieldAlert, color: 'text-primary', bg: 'bg-primary/10' },
                    { title: 'Active Students', value: '0', icon: Users, color: 'text-sage-600', bg: 'bg-slate-100' },
                    { title: 'Drills Completed', value: '0/0', icon: CheckCircle, color: 'text-safe', bg: 'bg-safe/10' },
                    { title: 'Critical Alerts', value: '0', icon: AlertTriangle, color: 'text-emergency', bg: 'bg-emergency/10' },
                ].map((stat, i) => (
                    <Card key={i}>
                        <CardContent className="p-5 flex items-center gap-4">
                            <div className={`h-12 w-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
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
                        <CardTitle>Monthly Drill Participation</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 p-0 pb-6 pr-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={drillData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} domain={[0, 100]} />
                                <Tooltip
                                    cursor={{ fill: '#F1F5F9' }}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="participation" fill="var(--color-primary)" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="flex flex-col h-[400px]">
                    <CardHeader>
                        <CardTitle>Awareness Score Trend</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 p-0 pb-6 pr-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={drillData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} domain={[0, 100]} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Line type="monotone" dataKey="avgScore" stroke="var(--color-safe)" strokeWidth={3} dot={{ r: 6, strokeWidth: 2 }} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
