import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '../components/Card';
import { Phone, Search, Loader2 } from 'lucide-react';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export default function EmergencyContacts() {
    const [contacts, setContacts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContacts = async () => {
            try {
                const res = await fetch('/api/contacts');
                const data = await res.json();
                setContacts(data);
            } catch (error) {
                console.error("Failed to fetch contacts", error);
            } finally {
                setLoading(false);
            }
        };

        fetchContacts();
    }, []);

    const filteredContacts = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.type.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getIconColor = (type) => {
        switch (type) {
            case 'medical': return 'text-safe bg-safe/10';
            case 'fire': return 'text-emergency bg-emergency/10';
            case 'security': return 'text-primary bg-primary/10';
            case 'disaster': return 'text-warning bg-warning/10';
            default: return 'text-slate-500 bg-slate-100';
        }
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Emergency Directory</h1>
                    <p className="text-slate-500">Quick access to essential response teams and authorities.</p>
                </div>
                <div className="w-full md:w-72 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                        type="text"
                        placeholder="Search contacts..."
                        className="pl-10 h-10 w-full"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {loading ? (
                <div className="h-64 flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredContacts.map(contact => (
                        <Card key={contact.id} className="hover:shadow-md transition-shadow group">
                            <CardContent className="p-5 flex items-start gap-4 h-full">
                                <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 ${getIconColor(contact.type)}`}>
                                    <Phone className="h-6 w-6" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-slate-900 line-clamp-1">{contact.name}</h3>
                                    <p className="text-sm text-slate-500 capitalize mt-0.5">{contact.type} Responder</p>

                                    <div className="mt-4 pt-4 border-t border-slate-100">
                                        <div className="flex items-center justify-between">
                                            <span className="text-lg font-bold tracking-wider text-slate-800">{contact.number}</span>
                                            <Button variant="outline" size="sm" className="h-8 px-3 rounded-lg text-xs font-semibold group-hover:bg-primary group-hover:text-white transition-colors">
                                                Call Now
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}

                    {filteredContacts.length === 0 && (
                        <div className="col-span-full py-12 text-center text-slate-500 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                            No contacts found matching "{searchTerm}"
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
