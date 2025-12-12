import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { FaUser, FaEnvelope, FaLock, FaSpinner, FaIdCard, FaGraduationCap, FaUniversity } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Register = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: 'alumni',
        nim: '',
        graduation_year: '',
        // UBAH DISINI: Default langsung Teknik Informatika
        prodi: 'Teknik Informatika' 
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        
        if (formData.password !== formData.password_confirmation) {
            return toast.error("Konfirmasi password tidak cocok!");
        }

        setLoading(true);
        const toastId = toast.loading('Mendaftarkan akun...');

        try {
            await api.post('/register', formData);
            toast.success('Registrasi Berhasil! Silakan Login.', { id: toastId });
            setTimeout(() => navigate('/'), 1500);
        } catch (error) {
            const msg = error.response?.data?.message || 'Registrasi Gagal.';
            toast.error(msg, { id: toastId });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-sisda-dark to-blue-900 py-10">
            <div className="w-full max-w-2xl bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20 animate-slide-up">
                
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold text-gray-800">Registrasi Alumni</h2>
                    <p className="text-gray-500 text-sm mt-2">Bergabunglah dengan Keluarga Besar Teknik Informatika</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-4">
                    
                    {/* Baris 1: Nama & Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative">
                            <FaUser className="absolute top-3.5 left-3 text-gray-400" />
                            <input name="name" type="text" className="w-full pl-10 py-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-sisda-orange outline-none text-sm" placeholder="Nama Lengkap" onChange={handleChange} required />
                        </div>
                        <div className="relative">
                            <FaEnvelope className="absolute top-3.5 left-3 text-gray-400" />
                            <input name="email" type="email" className="w-full pl-10 py-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-sisda-orange outline-none text-sm" placeholder="Email Address" onChange={handleChange} required />
                        </div>
                    </div>

                    {/* Baris 2: NIM & Tahun Lulus */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative">
                            <FaIdCard className="absolute top-3.5 left-3 text-gray-400" />
                            <input name="nim" type="text" className="w-full pl-10 py-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-sisda-orange outline-none text-sm" placeholder="NIM" onChange={handleChange} required />
                        </div>
                        <div className="relative">
                            <FaGraduationCap className="absolute top-3.5 left-3 text-gray-400" />
                            <input name="graduation_year" type="number" className="w-full pl-10 py-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-sisda-orange outline-none text-sm" placeholder="Tahun Lulus (Contoh: 2023)" onChange={handleChange} required />
                        </div>
                    </div>

                    {/* Baris 3: Prodi (OTOMATIS TERKUNCI) */}
                    <div className="relative">
                        <FaUniversity className="absolute top-3.5 left-3 text-gray-500" />
                        {/* Ubah Select menjadi Input ReadOnly */}
                        <input 
                            type="text" 
                            name="prodi"
                            value="Teknik Informatika" // Nilai mati
                            readOnly // Tidak bisa diedit
                            className="w-full pl-10 py-3 border border-gray-300 rounded-lg bg-gray-200 text-gray-600 font-bold outline-none text-sm cursor-not-allowed"
                        />
                        <p className="text-[10px] text-gray-500 mt-1 ml-1">*Program Studi otomatis terisi.</p>
                    </div>

                    {/* Baris 4: Password */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative">
                            <FaLock className="absolute top-3.5 left-3 text-gray-400" />
                            <input name="password" type="password" className="w-full pl-10 py-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-sisda-orange outline-none text-sm" placeholder="Password" onChange={handleChange} required />
                        </div>
                        <div className="relative">
                            <FaLock className="absolute top-3.5 left-3 text-gray-400" />
                            <input name="password_confirmation" type="password" className="w-full pl-10 py-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-sisda-orange outline-none text-sm" placeholder="Ulangi Password" onChange={handleChange} required />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-sisda-dark text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-gray-800 transform hover:-translate-y-0.5 transition-all mt-6"
                    >
                        {loading ? <FaSpinner className="animate-spin mx-auto" /> : 'Daftar Sekarang'}
                    </button>
                </form>

                <div className="mt-6 text-center border-t pt-4">
                    <p className="text-sm text-gray-600">
                        Sudah punya akun?{' '}
                        <Link to="/" className="font-bold text-sisda-orange hover:text-orange-700 transition-colors">
                            Login Disini
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;