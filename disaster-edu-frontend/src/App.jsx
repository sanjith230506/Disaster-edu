import React, { useState } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DashboardLayout from './layouts/DashboardLayout';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboard';
import VirtualDrill from './pages/VirtualDrill';
import RealTimeAlerts from './pages/RealTimeAlerts';
import EmergencyContacts from './pages/EmergencyContacts';
import ClassAnalytics from './pages/ClassAnalytics';
import LearningModules from './pages/LearningModules';
import GamifiedQuiz from './pages/GamifiedQuiz';
import Settings from './pages/Settings';
import AIAssistant from './pages/AIAssistant';
import { Card, CardContent } from './components/Card';
import { Button } from './components/Button';
import { ShieldAlert } from 'lucide-react';

function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState('student');
  const [idNumber, setIdNumber] = useState('94827');
  const [password, setPassword] = useState('mock123'); // Preset for easy dev
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ idNumber, password, role }),
      });

      let data;
      try {
        data = await response.json();
      } catch (e) {
        throw new Error('Could not connect to the server. Please ensure the backend is running.');
      }

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      // Store JWT token and user info
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify({
        id: data._id,
        name: data.name,
        role: data.role,
        idNumber: data.idNumber
      }));

      // Navigate to dashboard
      navigate('/dashboard', { state: { role: data.role } });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl shadow-slate-200/50">
        <CardContent className="p-8">
          <div className="flex flex-col items-center mb-6">
            <div className="bg-emergency p-3 rounded-xl mb-4 shadow-sm shadow-emergency/20">
              <ShieldAlert className="text-white h-8 w-8" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Welcome Back</h2>
            <p className="text-slate-500 mt-1">Sign in to your learning dashboard</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-xl text-center border border-red-100">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">User Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher (Instructor)</option>
                <option value="admin">Administrator</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">ID Number</label>
              <input
                type="text"
                value={idNumber}
                onChange={(e) => setIdNumber(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                required
              />
            </div>

            <Button type="submit" size="lg" className="w-full mt-4 font-bold group" disabled={isLoading}>
              {isLoading ? 'Authenticating...' : 'Access Platform'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

// Simple wrapper for prototyping
function ProtectedRoute({ children, role }) {
  return (
    <DashboardLayout role={role}>
      {children}
    </DashboardLayout>
  );
}

function App() {
  const location = useLocation();
  const role = location.state?.role || 'student';

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Navigate to="/login" />} />

      {/* Dashboard Routes */}
      <Route path="/dashboard" element={
        <ProtectedRoute role={role}>
          {role === 'admin' ? <AdminDashboard /> : role === 'teacher' ? <TeacherDashboard /> : <StudentDashboard />}
        </ProtectedRoute>
      } />

      {/* Simulation Route */}
      <Route path="/drills" element={
        <ProtectedRoute role={role}>
          <VirtualDrill />
        </ProtectedRoute>
      } />

      {/* New Pages */}
      <Route path="/alerts" element={
        <ProtectedRoute role={role}>
          <RealTimeAlerts />
        </ProtectedRoute>
      } />

      <Route path="/contacts" element={
        <ProtectedRoute role={role}>
          <EmergencyContacts />
        </ProtectedRoute>
      } />

      <Route path="/analytics" element={
        <ProtectedRoute role={role}>
          <ClassAnalytics />
        </ProtectedRoute>
      } />

      {/* Actual feature routes */}
      <Route path="/modules" element={<ProtectedRoute role={role}><LearningModules /></ProtectedRoute>} />
      <Route path="/quiz" element={<ProtectedRoute role={role}><GamifiedQuiz /></ProtectedRoute>} />
      <Route path="/ai-assistant" element={<ProtectedRoute role={role}><AIAssistant /></ProtectedRoute>} />

      {/* Admin Fallbacks */}
      <Route path="/users" element={<ProtectedRoute role={role}><div className="p-10 text-center"><h2 className="text-2xl font-bold text-slate-400">User Management</h2><p className="mt-2 text-slate-500">Institution roster management coming soon.</p></div></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute role={role}><Settings /></ProtectedRoute>} />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
