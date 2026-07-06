import { Link } from 'react-router-dom';
import { Bell, ShieldAlert, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar({ role }) {
    return (
        <nav className="fixed top-0 w-full glass z-50 px-6 py-4 flex justify-between items-center shadow-sm">
            <Link to="/" className="flex items-center gap-2">
                <div className="bg-emergency p-2 rounded-lg">
                    <ShieldAlert className="text-white h-6 w-6" />
                </div>
                <span className="font-bold text-xl tracking-tight">Disaster<span className="text-emergency">Edu</span></span>
            </Link>

            <div className="flex items-center gap-6">
                {role ? (
                    <>
                        <button className="relative p-2 rounded-full hover:bg-slate-100 transition-colors">
                            <Bell className="h-5 w-5 text-slate-600" />
                            <span className="absolute top-1 right-1 h-2.5 w-2.5 bg-emergency rounded-full border-2 border-white"></span>
                        </button>
                        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-semibold">{role === 'student' ? 'Student' : role === 'teacher' ? 'Teacher' : 'Admin'}</p>
                                <p className="text-xs text-slate-500">ID: 94827</p>
                            </div>
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <User className="h-5 w-5" />
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex items-center gap-3">
                        <Link to="/login" className="px-4 py-2 font-medium text-slate-600 hover:text-slate-900 transition-colors">
                            Login
                        </Link>
                        <Link to="/register" className="px-5 py-2 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors shadow-sm">
                            Register
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
