import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card';
import { Button } from '../components/Button';
import {
    User,
    Bell,
    Shield,
    Database,
    Globe,
    Lock,
    Save,
    Trash2,
    RefreshCw
} from 'lucide-react';

export default function Settings() {
    const [activeTab, setActiveTab] = useState('profile');
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            alert('Settings saved successfully!');
        }, 1000);
    };

    const tabs = [
        { id: 'profile', label: 'Admin Profile', icon: User },
        { id: 'system', label: 'System Config', icon: Database },
        { id: 'notifications', label: 'Alert Settings', icon: Bell },
        { id: 'security', label: 'Security', icon: Shield },
    ];

    const renderTabContent = () => {
        switch (activeTab) {
            case 'profile':
                return (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Display Name</label>
                                <input type="text" defaultValue="Systems Administrator" className="w-full p-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Email Address</label>
                                <input type="email" defaultValue="admin@disasteredu.org" className="w-full p-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                            </div>
                        </div>
                        <div className="pt-4 border-t border-slate-100 flex justify-end">
                            <Button onClick={handleSave} disabled={isSaving}>
                                <Save className="h-4 w-4 mr-2" /> {isSaving ? 'Saving...' : 'Update Profile'}
                            </Button>
                        </div>
                    </div>
                );
            case 'system':
                return (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                            <div>
                                <h4 className="font-semibold text-slate-800 tracking-tight">System Deployment Mode</h4>
                                <p className="text-sm text-slate-500">Currently in Institutional Development Mode</p>
                            </div>
                            <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold ring-1 ring-inset ring-emerald-600/20">ACTIVE</div>
                        </div>
                        <div className="space-y-4">
                            <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider">Storage & Database</h4>
                            <div className="flex items-center justify-between">
                                <span className="text-slate-600">Database Auto-Backups</span>
                                <div className="h-6 w-11 bg-primary rounded-full relative cursor-pointer">
                                    <div className="absolute right-0.5 top-0.5 h-5 w-5 bg-white rounded-full shadow-sm" />
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-slate-600">Sync with National Node (NDMA)</span>
                                <div className="h-6 w-11 bg-slate-200 rounded-full relative cursor-pointer">
                                    <div className="absolute left-0.5 top-0.5 h-5 w-5 bg-white rounded-full shadow-sm" />
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'notifications':
                return (
                    <div className="space-y-6">
                        <div className="space-y-4">
                            <div className="p-4 border border-slate-100 rounded-xl space-y-4">
                                <div className="flex items-center gap-3">
                                    <Bell className="h-5 w-5 text-primary" />
                                    <h4 className="font-bold text-slate-800">Critical Alert Broadcast</h4>
                                </div>
                                <p className="text-sm text-slate-500">Configure how high-priority disaster warnings are disseminated through the system.</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                                    <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                                        <input type="checkbox" defaultChecked /> Push Notifications to Apps
                                    </label>
                                    <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                                        <input type="checkbox" defaultChecked /> SMS Emergency Broadcast
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'security':
                return (
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 text-emergency p-4 bg-red-50 rounded-xl border border-red-100">
                            <Lock className="h-8 w-8" />
                            <div>
                                <h4 className="font-bold tracking-tight">Root Access Security</h4>
                                <p className="text-sm opacity-90">All administrator actions are logged with UTC timestamps and IP headers.</p>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4">
                            <Button variant="outline" className="justify-start gap-2">
                                <RefreshCw className="h-4 w-4" /> Rotate API Keys
                            </Button>
                            <Button variant="emergency" className="justify-start gap-2 w-fit">
                                <Trash2 className="h-4 w-4" /> Purge Old System Logs
                            </Button>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">System Settings</h1>
                <p className="text-slate-500">Manage the platform configuration, security, and administrative preferences.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Sidebar Navigation */}
                <Card className="lg:w-64 h-fit shrink-0 overflow-hidden">
                    <CardContent className="p-2">
                        <nav className="space-y-1">
                            {tabs.map((tab) => {
                                const Icon = tab.icon;
                                const isActive = activeTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`
                                            w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all
                                            ${isActive
                                                ? 'bg-primary text-white shadow-md shadow-primary/20'
                                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                            }
                                        `}
                                    >
                                        <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </nav>
                    </CardContent>
                </Card>

                {/* Main Content Area */}
                <Card className="flex-1">
                    <CardHeader className="border-b border-slate-50">
                        <CardTitle className="text-lg flex items-center gap-2">
                            {tabs.find(t => t.id === activeTab)?.label}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-8">
                        {renderTabContent()}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
