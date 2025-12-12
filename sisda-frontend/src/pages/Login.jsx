import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { FaGraduationCap, FaEnvelope, FaLock, FaSpinner, FaArrowRight } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loadingBtn, setLoadingBtn] = useState(false);
    
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoadingBtn(true);
        const toastId = toast.loading('Memproses login...');
        
        try {
            await login(email, password);
            toast.success('Login Berhasil!', { id: toastId });
            navigate('/dashboard'); 
        } catch (err) {
            toast.error('Email atau password salah.', { id: toastId });
        } finally {
            setLoadingBtn(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-sisda-dark to-blue-900 relative overflow-hidden">

            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

            <div className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-white/20 p-8 md:p-10 animate-fade-in">
                
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 text-sisda-orange mb-4 shadow-sm">
                        <FaGraduationCap size={32} />
                    </div>
                    <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight">SiSDA</h2>
                    <p className="text-gray-500 text-sm mt-2">Sistem Data Alumni Terpadu</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-4">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-sisda-orange transition-colors">
                                <FaEnvelope />
                            </div>
                            <input 
                                type="email" 
                                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sisda-orange focus:border-sisda-orange bg-gray-50 focus:bg-white transition-all outline-none text-sm" 
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-sisda-orange transition-colors">
                                <FaLock />
                            </div>
                            <input 
                                type="password" 
                                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sisda-orange focus:border-sisda-orange bg-gray-50 focus:bg-white transition-all outline-none text-sm" 
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center text-gray-600 cursor-pointer">
                            <input type="checkbox" className="mr-2 rounded text-sisda-orange focus:ring-sisda-orange" />
                            Ingat Saya
                        </label>
                        <a href="#" className="font-medium text-sisda-orange hover:text-orange-600">Lupa Password?</a>
                    </div>

                    <button 
                        type="submit" 
                        disabled={loadingBtn}
                        className="w-full flex items-center justify-center bg-gradient-to-r from-sisda-orange to-orange-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loadingBtn ? <FaSpinner className="animate-spin mr-2" /> : 'Masuk ke Akun'} 
                        {!loadingBtn && <FaArrowRight className="ml-2" />}
                    </button>
                </form>

                <div className="mt-8 text-center border-t border-gray-100 pt-6">
                    <p className="text-sm text-gray-600">
                        Belum memiliki akun?{' '}
                        <Link to="/register" className="font-bold text-sisda-dark hover:text-blue-700 transition-colors">
                            Daftar Sekarang
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;