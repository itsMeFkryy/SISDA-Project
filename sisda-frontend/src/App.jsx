import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Toaster } from 'react-hot-toast'; 

import MainLayout from './components/MainLayout'; 
import LandingPage from './pages/LandingPage'; // Import Halaman Baru
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Profil from './pages/Profil';
import DataAlumni from './pages/DataAlumni';
import SebaranAlumni from './pages/SebaranAlumni';
import Berita from './pages/Berita';
import Forum from './pages/Forum';
import Register from './pages/Register';
import PublicProfile from './pages/PublicProfile';

// Proteksi Halaman Dashboard
const ProtectedRoute = ({ children }) => {
    const { token, loading } = useAuth();
    if (loading) return <div className="flex h-screen items-center justify-center">Loading...</div>;
    if (!token) return <Navigate to="/" replace />; 
    
    return children;
};

// Proteksi Halaman Login (Jika sudah login, jangan boleh ke Login/Landing lagi, langsung Dashboard)
const GuestRoute = ({ children }) => {
    const { token, loading } = useAuth();
    if (loading) return null;
    if (token) return <Navigate to="/dashboard" replace />;
    return children;
};

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Toaster 
                    position="top-right"
                    toastOptions={{
                        duration: 4000,
                        style: { background: '#333', color: '#fff' },
                        success: { style: { background: '#27AE60' } },
                        error: { style: { background: '#E74C3C' } },
                    }}
                />

                <Routes>
                    {/* 1. HALAMAN PUBLIK (LANDING PAGE) */}
                    <Route path="/" element={
                        <GuestRoute>
                            <LandingPage />
                        </GuestRoute>
                    } />

                    {/* 2. HALAMAN LOGIN & REGISTER */}
                    <Route path="/login" element={
                        <GuestRoute>
                            <Login />
                        </GuestRoute>
                    } />
                    
                    <Route path="/register" element={
                        <GuestRoute>
                            <Register />
                        </GuestRoute>
                    } />

                    <Route path="/alumni/:id" element={<PublicProfile />} />
                    
                    {/* 3. HALAMAN DASHBOARD (PRIVATE - BUTUH LOGIN) */}
                    <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/profile" element={<Profil />} />
                        <Route path="/alumni" element={<DataAlumni />} />
                        <Route path="/map" element={<SebaranAlumni />} />
                        <Route path="/news" element={<Berita />} />
                        <Route path="/forum" element={<Forum />} />
                    </Route>
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;