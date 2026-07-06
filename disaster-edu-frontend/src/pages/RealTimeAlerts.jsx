import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '../components/Card';
import { AlertCircle, Clock, MapPin, Loader2, ShieldAlert } from 'lucide-react';
import { Button } from '../components/Button';

export default function RealTimeAlerts() {
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAlerts = async () => {
            try {
                const res = await fetch('/api/alerts');
                const data = await res.json();
                setAlerts(data);
            } catch (error) {
                console.error("Failed to fetch alerts", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAlerts();
    }, []);

    const getSeverityStyles = (severity) => {
        switch (severity.toLowerCase()) {
            case 'critical':
                return {
                    border: 'border-emergency/30',
                    bg: 'bg-emergency/5',
                    icon: 'text-emergency',
                    badge: 'bg-emergency text-white',
                    iconBg: 'bg-emergency/10'
                };
            case 'high':
                return {
                    border: 'border-warning/30',
                    bg: 'bg-warning/5',
                    icon: 'text-warning',
                    badge: 'bg-warning text-white',
                    iconBg: 'bg-warning/10'
                };
            default:
                return {
                    border: 'border-primary/30',
                    bg: 'bg-primary/5',
                    icon: 'text-primary',
                    badge: 'bg-primary text-white',
                    iconBg: 'bg-primary/10'
                };
        }
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Real-Time Alerts</h1>
                    <p className="text-slate-500">Active threats and regional advisories from authorities.</p>
                </div>
                <Button variant="outline" className="gap-2">
                    <ShieldAlert className="h-4 w-4" /> Subscribe to SMS
                </Button>
            </div>

            {loading ? (
                <div className="h-64 flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : alerts.length === 0 ? (
                <Card className="border-dashed border-2 bg-slate-50">
                    <CardContent className="h-64 flex flex-col items-center justify-center text-center">
                        <div className="h-16 w-16 bg-safe/10 text-safe rounded-full flex items-center justify-center mb-4">
                            <ShieldAlert className="h-8 w-8" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">No Active Alerts</h3>
                        <p className="text-slate-500 max-w-sm mt-2">All clear in your registered region. Enjoy your day safely.</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-4">
                    {alerts.map((alert) => {
                        const styles = getSeverityStyles(alert.severity);
                        return (
                            <Card key={alert.id} className={`border ${styles.border} ${styles.bg} transition-all hover:shadow-md`}>
                                <CardContent className="p-6">
                                    <div className="flex flex-col sm:flex-row gap-6">
                                        <div className="shrink-0">
                                            <div className={`h-14 w-14 rounded-2xl flex items-center justify-center ${styles.iconBg}`}>
                                                <AlertCircle className={`h-7 w-7 ${styles.icon}`} />
                                            </div>
                                        </div>

                                        <div className="flex-1 space-y-3">
                                            <div className="flex flex-wrap items-center gap-3">
                                                <h3 className="text-xl font-bold text-slate-900">{alert.title}</h3>
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide ${styles.badge}`}>
                                                    {alert.severity} Priority
                                                </span>
                                            </div>

                                            <p className="text-slate-700 text-lg leading-relaxed">
                                                {alert.message}
                                            </p>

                                            <div className="flex flex-wrap gap-4 pt-3 mt-4 border-t border-slate-200/60 text-sm font-medium text-slate-500">
                                                <div className="flex items-center gap-1.5">
                                                    <MapPin className="h-4 w-4" />
                                                    {alert.region}
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <Clock className="h-4 w-4" />
                                                    Issued {alert.time}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="shrink-0 flex sm:flex-col gap-3 justify-center sm:justify-start border-t sm:border-t-0 pt-4 sm:pt-0 border-slate-200/60 mt-4 sm:mt-0">
                                            <Button variant="default" className="w-full sm:w-auto">View Details</Button>
                                            <Button variant="outline" className="w-full sm:w-auto">Advisories</Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
