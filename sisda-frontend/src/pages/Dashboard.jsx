import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Doughnut, Bar } from 'react-chartjs-2';
import { 
    Chart as ChartJS, 
    ArcElement, 
    Tooltip, 
    Legend, 
    CategoryScale, 
    LinearScale, 
    BarElement 
} from 'chart.js';
import { 
    FaUserGraduate, 
    FaBriefcase, 
    FaCalendarAlt, 
    FaArrowRight, 
    FaBullhorn, 
    FaUserEdit, 
    FaSearch,
    FaUniversity,
    FaNewspaper
} from 'react-icons/fa';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [stats, setStats] = useState({ 
        total: 0, 
        working: 0, 
        new_this_month: 0,
        chart_graduation: {}, 
        chart_job: {} 
    });
    
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/stats');
                setStats(res.data);
            } catch (error) {
                console.error("Gagal memuat statistik", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const jobChartData = {
        labels: ['Sudah Bekerja', 'Belum/Mencari Kerja'],
        datasets: [{
            data: [stats.chart_job?.Bekerja || 0, stats.chart_job?.['Belum Bekerja'] || 0],
            backgroundColor: ['#10B981', '#F3F4F6'], 
            borderWidth: 0,
            hoverOffset: 10
        }]
    };
    const jobChartOptions = {
        plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20 } } },
        cutout: '75%',
        responsive: true,
        maintainAspectRatio: false,
    };

    const gradChartData = {
        labels: Object.keys(stats.chart_graduation || {}),
        datasets: [{
            label: 'Jumlah Alumni',
            data: Object.values(stats.chart_graduation || {}),
            backgroundColor: '#F97316', 
            borderRadius: 8,
            barThickness: 40,
        }]
    };
    const gradChartOptions = {
        plugins: { legend: { display: false } },
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: { beginAtZero: true, grid: { color: '#f3f4f6' }, border: { display: false } },
            x: { grid: { display: false }, border: { display: false } }
        }
    };

    if (loading) return (
        <div className="animate-pulse space-y-8 p-4">
            <div className="h-48 bg-gray-200 rounded-3xl w-full"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1,2,3].map(i => <div key={i} className="h-32 bg-gray-200 rounded-2xl"></div>)}
            </div>
        </div>
    );

    return (
        <div className="space-y-10 animate-fade-in pb-12">

            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-slate-900 via-[#0f172a] to-[#1e3a8a] text-white p-10 shadow-2xl shadow-blue-900/20 group">

                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl group-hover:bg-blue-500/30 transition-all duration-700"></div>
                <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl group-hover:bg-purple-500/30 transition-all duration-700"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="max-w-xl space-y-5">
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                            Selamat Datang, <br/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">
                                {user?.name}
                            </span> 👋
                        </h1>
                        <p className="text-blue-100/90 text-base md:text-lg leading-relaxed font-light">
                            Selamat datang di Dashboard Alumni <strong>Teknik Informatika UNILA</strong>. 
                            Pantau statistik angkatan, cari rekan lama, dan perluas jaringan karirmu disini.
                        </p>
                        
                        <div className="flex flex-wrap gap-4 pt-4">
                            <button 
                                onClick={() => navigate('/profile')} 
                                className="px-6 py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-blue-50 hover:scale-105 transition-all shadow-lg flex items-center gap-2"
                            >
                                <FaUserEdit className="text-blue-600"/> Perbarui Profil
                            </button>
                            <button 
                                onClick={() => navigate('/alumni')} 
                                className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 hover:border-white/40 transition-all flex items-center gap-2"
                            >
                                <FaSearch /> Cari Alumni
                            </button>
                        </div>
                    </div>

                    <div className="hidden md:block relative animate-float">
                        <div className="absolute inset-0 bg-blue-400/30 blur-[50px] rounded-full"></div>
                        <FaUniversity size={160} className="relative z-10 text-white drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform -rotate-6" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div onClick={() => navigate('/alumni')} className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 cursor-pointer group">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Total Alumni</p>
                            <h3 className="text-4xl font-black text-slate-800 group-hover:text-blue-600 transition-colors">{stats.total}</h3>
                        </div>
                        <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-xl group-hover:rotate-12 transition-transform">
                            <FaUserGraduate />
                        </div>
                    </div>
                    <div className="mt-8 flex items-center text-sm font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                        Lihat Data <FaArrowRight className="ml-2" />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Terserap Kerja</p>
                            <h3 className="text-4xl font-black text-slate-800">{stats.working}</h3>
                        </div>
                        <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center text-xl">
                            <FaBriefcase />
                        </div>
                    </div>
                    <div className="mt-6">
                        <div className="flex justify-between text-xs font-medium text-gray-400 mb-1">
                            <span>Persentase</span>
                            <span>{Math.round((stats.working / stats.total) * 100) || 0}%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                            <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${(stats.working / stats.total) * 100}%` }}></div>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Alumni Baru</p>
                            <h3 className="text-4xl font-black text-slate-800">+{stats.new_this_month}</h3>
                        </div>
                        <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center text-xl">
                            <FaCalendarAlt />
                        </div>
                    </div>
                    <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 bg-purple-50 text-purple-700 text-xs font-bold rounded-lg">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                        </span>
                        Bulan Ini
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div>
                        <h3 className="font-bold text-gray-800 text-lg mb-1">Status Karir</h3>
                        <p className="text-gray-400 text-sm">Rasio alumni yang sudah bekerja</p>
                    </div>
                    <div className="relative py-6">
                        <Doughnut data={jobChartData} options={jobChartOptions} />
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-3xl font-black text-slate-800">{stats.working}</span>
                            <span className="text-xs font-bold text-gray-400 uppercase">Orang</span>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-8 gap-4">
                        <div>
                            <h3 className="font-bold text-gray-800 text-lg mb-1">Tren Kelulusan</h3>
                            <p className="text-gray-400 text-sm">Jumlah lulusan Teknik Informatika 5 tahun terakhir</p>
                        </div>
                        <button className="text-sm font-bold text-orange-500 bg-orange-50 px-4 py-2 rounded-xl hover:bg-orange-100 transition">
                            Unduh Laporan
                        </button>
                    </div>
                    <div className="h-72 w-full">
                        {Object.keys(stats.chart_graduation || {}).length > 0 ? (
                            <Bar data={gradChartData} options={gradChartOptions} />
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-gray-400 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-100">
                                <span className="text-sm">Belum ada data visualisasi</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div>
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                    <span className="w-2 h-8 bg-slate-800 rounded-full"></span>
                    Menu Pintas
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <button 
                        onClick={() => navigate('/forum')}
                        className="group relative bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 text-left overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-40 h-40 bg-blue-50 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-125 transition-transform duration-700"></div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                                <FaBullhorn size={24} />
                            </div>
                            <h4 className="text-xl font-bold text-slate-800 mb-2">Forum Diskusi</h4>
                            <p className="text-sm text-gray-500 leading-relaxed mb-6">Ruang interaksi antar alumni untuk berbagi informasi dan diskusi.</p>
                            <div className="flex items-center text-sm font-bold text-blue-600 group-hover:gap-2 transition-all">
                                Buka Forum <FaArrowRight className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        </div>
                    </button>

                    <button 
                        onClick={() => navigate('/map')}
                        className="group relative bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-300 text-left overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-40 h-40 bg-green-50 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-125 transition-transform duration-700"></div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                                <FaUniversity size={24} />
                            </div>
                            <h4 className="text-xl font-bold text-slate-800 mb-2">Peta Sebaran</h4>
                            <p className="text-sm text-gray-500 leading-relaxed mb-6">Lihat visualisasi lokasi kerja alumni di seluruh Indonesia.</p>
                            <div className="flex items-center text-sm font-bold text-green-600 group-hover:gap-2 transition-all">
                                Lihat Peta <FaArrowRight className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        </div>
                    </button>

                     <button 
                        onClick={() => navigate('/news')}
                        className="group relative bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-rose-500/10 transition-all duration-300 text-left overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-40 h-40 bg-rose-50 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-125 transition-transform duration-700"></div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-rose-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                                <FaNewspaper size={24} />
                            </div>
                            <h4 className="text-xl font-bold text-slate-800 mb-2">Berita Kampus</h4>
                            <p className="text-sm text-gray-500 leading-relaxed mb-6">Informasi terkini seputar kegiatan kampus dan reuni alumni.</p>
                            <div className="flex items-center text-sm font-bold text-rose-600 group-hover:gap-2 transition-all">
                                Baca Berita <FaArrowRight className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        </div>
                    </button>

                </div>
            </div>
        </div>
    );
};

export default Dashboard;