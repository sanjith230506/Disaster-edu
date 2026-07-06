import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import {
    Users,
    FileSpreadsheet,
    AlertTriangle,
    TrendingUp,
    CheckCircle,
    Plus,
    Calendar,
    Search,
    UserPlus,
    X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TeacherDashboard() {
    const [students, setStudents] = useState([
        { id: '1', name: 'John Doe', idNumber: '94821', status: 'Incomplete', score: '--' },
        { id: '2', name: 'Sarah Miller', idNumber: '94822', status: 'Completed', score: '85' },
        { id: '3', name: 'Alex Wong', idNumber: '94823', status: 'Enrolled', score: '--' },
    ]);

    const [assignedDrills, setAssignedDrills] = useState([]);

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [newStudent, setNewStudent] = useState({ name: '', idNumber: '' });
    const [selectedDrill, setSelectedDrill] = useState('Earthquake Drop & Cover');
    const [drillDate, setDrillDate] = useState('');

    const classStats = [
        { title: 'Class Preparedness', value: '42%', icon: TrendingUp, color: 'text-primary', bg: 'bg-primary/10' },
        { title: 'Students Active', value: `${students.length}/30`, icon: Users, color: 'text-safe', bg: 'bg-safe/10' },
        { title: 'Drills Completed', value: assignedDrills.length.toString(), icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-100' },
        { title: 'At Risk Students', value: '1', icon: AlertTriangle, color: 'text-warning', bg: 'bg-warning/10' }
    ];

    const handleAddStudent = (e) => {
        e.preventDefault();
        if (!newStudent.name || !newStudent.idNumber) return;

        setStudents([...students, {
            id: Date.now().toString(),
            name: newStudent.name,
            idNumber: newStudent.idNumber,
            status: 'Enrolled',
            score: '--'
        }]);
        setNewStudent({ name: '', idNumber: '' });
        setIsAddModalOpen(false);
    };

    const handleAssignDrill = () => {
        if (!drillDate) {
            alert('Please select a deadline for the drill.');
            return;
        }
        const newDrill = {
            id: Date.now(),
            title: selectedDrill,
            date: drillDate,
            status: 'Active'
        };
        setAssignedDrills([newDrill, ...assignedDrills]);
        alert(`Successfully assigned ${selectedDrill} to the class!`);
    };

    return (
        <div className="space-y-6">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Teacher Dashboard: Class 10-A</h1>
                    <p className="text-slate-500 font-medium mt-1">Institutional Portal • Year 2024-25</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <Button variant="outline" className="gap-2" onClick={() => alert('Generating PDF report...')}>
                        <FileSpreadsheet className="h-4 w-4" /> Export Report
                    </Button>
                    <Button className="gap-2 shadow-lg shadow-primary/30" onClick={() => setIsAddModalOpen(true)}>
                        <UserPlus className="h-4 w-4" /> Add Student
                    </Button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {classStats.map((stat, i) => (
                    <Card key={i} className="border-none shadow-sm shadow-slate-200/50">
                        <CardContent className="p-5 flex items-center gap-4">
                            <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color} shadow-sm`}>
                                <stat.icon className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.title}</p>
                                <h3 className="text-2xl font-black text-slate-800 leading-tight">{stat.value}</h3>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Main Content Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Student Performance Roster */}
                <Card className="lg:col-span-2 overflow-hidden border-slate-100 shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50 bg-slate-50/50">
                        <div>
                            <CardTitle>Student Roster</CardTitle>
                            <p className="text-sm font-medium text-slate-400">Real-time status tracking</p>
                        </div>
                        <div className="relative">
                            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-9 pr-4 py-1.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/10"
                            />
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50/50 border-b border-slate-100">
                                    <tr>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Student Name</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase text-center">ID Number</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase text-center">Status</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase text-center">Score</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {students.map((student) => (
                                        <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
                                            <td className="px-6 py-4 font-bold text-slate-700">{student.name}</td>
                                            <td className="px-6 py-4 text-sm text-slate-500 text-center">{student.idNumber}</td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${student.status === 'Completed' ? 'bg-safe/10 text-safe-hover border border-safe/20' :
                                                    student.status === 'Incomplete' ? 'bg-emergency/10 text-emergency border border-emergency/20' :
                                                        'bg-blue-50 text-blue-600 border border-blue-100'
                                                    }`}>
                                                    {student.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-center font-black text-slate-800">{student.score}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {/* Drill Assignment Panel */}
                <div className="space-y-6">
                    <Card className="border-primary/10 shadow-lg shadow-primary/5">
                        <CardHeader className="bg-gradient-to-r from-primary to-indigo-600 text-white rounded-t-xl py-5">
                            <CardTitle className="flex items-center gap-2">
                                <Plus className="h-5 w-5" /> Assign New Drill
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                            <div className="space-y-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-400 uppercase px-1">Drill Module</label>
                                    <select
                                        value={selectedDrill}
                                        onChange={(e) => setSelectedDrill(e.target.value)}
                                        className="w-full p-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium focus:ring-2 focus:ring-primary/20 outline-none"
                                    >
                                        <option>Earthquake Drop & Cover</option>
                                        <option>Flood Evacuation</option>
                                        <option>Chemical Spill Response</option>
                                        <option>Cyclone Sheltering</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-400 uppercase px-1 flex items-center gap-1">
                                        <Calendar className="h-3 w-3" /> Due Date
                                    </label>
                                    <Input
                                        type="date"
                                        value={drillDate}
                                        onChange={(e) => setDrillDate(e.target.value)}
                                        className="bg-white"
                                    />
                                </div>
                                <Button className="w-full h-12 text-md font-bold shadow-lg shadow-primary/20" onClick={handleAssignDrill}>
                                    Activate Broadcast
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-3 border-b border-slate-50">
                            <CardTitle className="text-base">Active Assignments</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4">
                            <div className="space-y-3">
                                {assignedDrills.map((drill) => (
                                    <div key={drill.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-50 bg-slate-50/50">
                                        <div className="flex items-center gap-3">
                                            <div className="h-8 w-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                                                <TrendingUp className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-bold text-slate-800 leading-tight">{drill.title}</h4>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Deadline: {drill.date}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Modal: Add Student */}
            <AnimatePresence>
                {isAddModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                            onClick={() => setIsAddModalOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            className="w-full max-w-md"
                        >
                            <Card className="shadow-2xl shadow-slate-900/20 border-none relative z-10">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-xl">Enroll New Student</CardTitle>
                                    <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                                        <X className="h-5 w-5" />
                                    </button>
                                </CardHeader>
                                <CardContent className="pt-4">
                                    <form onSubmit={handleAddStudent} className="space-y-5">
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black text-slate-400 uppercase px-1">Full Identity Name</label>
                                            <Input
                                                required
                                                placeholder="e.g. Robert Smith"
                                                value={newStudent.name}
                                                onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black text-slate-400 uppercase px-1">Institutional ID Number</label>
                                            <Input
                                                required
                                                placeholder="e.g. 94855"
                                                value={newStudent.idNumber}
                                                onChange={(e) => setNewStudent({ ...newStudent, idNumber: e.target.value })}
                                            />
                                        </div>
                                        <div className="flex gap-3 pt-3">
                                            <Button variant="outline" type="button" className="flex-1" onClick={() => setIsAddModalOpen(false)}>
                                                Cancel
                                            </Button>
                                            <Button type="submit" className="flex-1 font-bold">
                                                Enroll Pupil
                                            </Button>
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

