import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios'; 
import { 
    FaGraduationCap, FaSignInAlt, FaSearch, FaMapMarkedAlt, 
    FaNewspaper, FaUsers, FaArrowRight, FaBriefcase, FaBuilding, 
    FaCheckCircle, FaRocket, FaCalendarAlt
} from 'react-icons/fa';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({ iconUrl: icon, shadowUrl: iconShadow, iconSize: [25,41], iconAnchor: [12,41] });
L.Marker.prototype.options.icon = DefaultIcon;

const LandingPage = () => {
    const navigate = useNavigate();

    const [news, setNews] = useState([]);
    const [mapData, setMapData] = useState([]);
    const [alumni, setAlumni] = useState([]);
    const [stats, setStats] = useState({ total: 0, working: 0 });
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPublicData = async () => {
            try {
                const [resNews, resMap, resAlumni, resStats] = await Promise.all([
                    api.get('/news'),
                    api.get('/map-data'),
                    api.get('/alumni?page=1'), 
                    api.get('/stats')
                ]);
                
                setNews(resNews.data.slice(0, 3)); 
                setMapData(resMap.data);
                setAlumni(resAlumni.data.data ? resAlumni.data.data.slice(0, 8) : []); 
                setStats(resStats.data);
            } catch (error) {
                console.error("Gagal memuat data publik", error);
            } finally {
                setLoading(false);
            }
        };
        fetchPublicData();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        alert("Fitur pencarian lengkap tersedia setelah Login!");
    };

    const handleAlumniClick = (id) => {
        navigate(`/alumni/${id}`);
    };

    return (
        <div className="min-h-screen font-sans text-gray-700 overflow-x-hidden bg-[#F8F9FE]">
            
            <nav className="absolute w-full z-50 top-0 transition-all duration-300 border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-24 items-center">
                        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
                            <div className="bg-gradient-to-br from-sisda-orange to-orange-600 p-2.5 rounded-xl text-white shadow-lg shadow-orange-500/30 backdrop-blur-sm">
                                <FaGraduationCap size={24} />
                            </div>
                            <h1 className="text-2xl font-extrabold tracking-tight text-white drop-shadow-md">
                                SiS<span className="text-sisda-orange">DA</span>
                            </h1>
                        </div>
                        
                        <div className="flex items-center gap-4">
                            <Link 
                                to="/login" 
                                className="px-6 py-2.5 text-sm font-bold text-slate-900 bg-white rounded-xl hover:bg-gray-100 transition-all shadow-xl hover:-translate-y-0.5 flex items-center gap-2"
                            >
                                <FaSignInAlt /> Masuk
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="relative pt-40 pb-32 lg:pt-52 lg:pb-40 overflow-hidden">

                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-slate-900/85 mix-blend-multiply z-10"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#F8F9FE] opacity-20 z-10"></div> {/* Fade to bottom */}

                    <img 
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGaR9mbKf2m_AYJhrSHN5HRYrLuvB-rCi4eg&s" 
                        alt="Background Kampus" 
                        className="w-full h-full object-cover filter blur-[2px] scale-105"
                    />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center">
                    
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 shadow-sm mb-8 animate-fade-in-up backdrop-blur-md">
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        <span className="text-xs font-bold text-white uppercase tracking-wider">Portal Resmi Alumni Teknik Informatika</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-[1.1] tracking-tight drop-shadow-2xl">
                        Jalin Koneksi, <br className="hidden md:block"/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sisda-orange to-yellow-400">
                            Bangun Masa Depan.
                        </span>
                    </h1>
                    
                    <p className="text-blue-100/90 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light drop-shadow-md">
                        Bergabunglah dengan ribuan alumni lainnya. Temukan peluang karir, perluas jaringan profesional, dan tetap terhubung dengan almamater tercinta.
                    </p>

                    <form onSubmit={handleSearch} className="max-w-lg mx-auto relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-sisda-orange to-pink-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
                        <div className="relative flex items-center bg-white rounded-xl p-2 shadow-2xl">
                            <div className="pl-4 text-gray-400"><FaSearch /></div>
                            <input 
                                type="text" 
                                className="w-full p-4 outline-none text-gray-700 placeholder-gray-400 font-medium bg-transparent"
                                placeholder="Cari nama alumni, angkatan, atau keahlian..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <button className="bg-slate-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-slate-800 transition-colors">
                                Cari
                            </button>
                        </div>
                    </form>

                    <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto border-t border-white/10 pt-12">
                        {[
                            { label: 'Total Alumni', val: stats.total || 0, icon: <FaUsers /> },
                            { label: 'Sudah Bekerja', val: stats.working || 0, icon: <FaBriefcase /> },
                            { label: 'Mitra Perusahaan', val: '50+', icon: <FaBuilding /> },
                            { label: 'Angkatan', val: Object.keys(stats.chart_graduation || {}).length || '10+', icon: <FaGraduationCap /> },
                        ].map((stat, idx) => (
                            <div key={idx} className="flex flex-col items-center group">
                                <div className="text-sisda-orange mb-2 text-xl opacity-80 group-hover:scale-110 transition-transform">{stat.icon}</div>
                                <span className="text-3xl font-black text-white drop-shadow-md">{stat.val}</span>
                                <span className="text-sm font-semibold text-blue-200/70">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <section className="py-20 bg-white relative -mt-10 rounded-t-[3rem] z-30 shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.1)]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                        <div className="lg:col-span-1 space-y-6">
                            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 shadow-sm">
                                <FaMapMarkedAlt size={28} />
                            </div>
                            <h2 className="text-4xl font-extrabold text-slate-900 leading-tight">
                                Alumni Kita Ada <br/> <span className="text-sisda-orange">Dimana Saja?</span>
                            </h2>
                            <p className="text-gray-500 text-lg leading-relaxed">
                                Lihat visualisasi interaktif sebaran alumni di seluruh Indonesia. Temukan senior di kota tujuan karirmu.
                            </p>
                            
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                                    <FaCheckCircle className="text-green-500 text-xl" />
                                    <span className="font-bold text-gray-700">Data Real-time & Akurat</span>
                                </div>
                                <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                                    <FaCheckCircle className="text-green-500 text-xl" />
                                    <span className="font-bold text-gray-700">Filter Berdasarkan Provinsi</span>
                                </div>
                            </div>

                            <button onClick={() => navigate('/login')} className="mt-4 text-blue-600 font-bold flex items-center gap-2 hover:gap-4 transition-all">
                                Lihat Peta Lengkap <FaArrowRight />
                            </button>
                        </div>

                        <div className="lg:col-span-2">
                            <div className="h-[500px] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white ring-1 ring-gray-100 relative group">
                                {!loading && (
                                    <MapContainer center={[-2.5, 118.0]} zoom={5} style={{ height: '100%', width: '100%' }} scrollWheelZoom={false} zoomControl={false}>
                                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                        {mapData.map(item => (
                                            <Marker key={item.id} position={[item.latitude, item.longitude]}>
                                                <Popup>{item.user.name}</Popup>
                                            </Marker>
                                        ))}
                                    </MapContainer>
                                )}
                                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-white/50 shadow-lg flex justify-between items-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                    <div>
                                        <p className="font-bold text-slate-800">Sebaran Nasional</p>
                                        <p className="text-xs text-gray-500">{mapData.length} Alumni telah membagikan lokasi</p>
                                    </div>
                                    <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-bold">Explore</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-[#F8F9FE]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-sisda-orange font-bold uppercase tracking-widest text-xs mb-2 block">Direktori Alumni</span>
                        <h2 className="text-4xl font-black text-slate-900 mb-4">Wajah-wajah Sukses</h2>
                        <p className="text-gray-500">Membangun karir gemilang di berbagai perusahaan top nasional dan internasional.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {alumni.map((item) => (
                            <div 
                                key={item.id} 
                                onClick={() => handleAlumniClick(item.id)}
                                className="group bg-white rounded-3xl p-6 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border border-gray-100 relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-sisda-orange to-orange-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                                
                                <div className="relative mb-6 mx-auto w-24 h-24">
                                    <div className="absolute inset-0 bg-orange-100 rounded-full transform rotate-6 group-hover:rotate-12 transition-transform"></div>
                                    <img 
                                        src={item.photo_url || `https://ui-avatars.com/api/?name=${item.name}&background=random`} 
                                        className="w-full h-full rounded-full border-4 border-white shadow-md object-cover relative z-10"
                                        alt={item.name}
                                    />
                                </div>
                                
                                <div className="text-center">
                                    <h3 className="font-bold text-lg text-slate-800 truncate mb-1 group-hover:text-sisda-orange transition-colors">{item.name}</h3>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-4">
                                        Angkatan {item.alumni_profile?.graduation_year || '-'}
                                    </p>
                                    
                                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 group-hover:bg-orange-50 group-hover:border-orange-100 transition-colors">
                                        <p className="font-bold text-slate-700 text-sm truncate group-hover:text-orange-700">
                                            {item.alumni_profile?.current_job || 'Belum Mengisi'}
                                        </p>
                                        <p className="text-xs text-gray-400 truncate group-hover:text-orange-400">
                                            {item.alumni_profile?.company || 'Tertutup'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 text-center">
                        <Link 
                            to="/login"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-white border border-gray-200 text-slate-800 font-bold rounded-full shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all"
                        >
                            <FaSearch className="text-gray-400"/> Lihat Direktori Lengkap
                        </Link>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-4xl font-black text-slate-900 mb-2">Kabar Kampus</h2>
                            <p className="text-gray-500">Berita terbaru, event reuni, dan lowongan karir.</p>
                        </div>
                        <Link to="/login" className="hidden md:flex items-center gap-2 text-sisda-orange font-bold hover:underline">
                            Lihat Semua Berita <FaArrowRight />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {news.map((item, idx) => (
                            <div key={item.id} className={`group relative bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col ${idx === 0 ? 'md:col-span-2 md:flex-row h-full md:h-80' : ''}`}>
                                
                                <div className={`overflow-hidden relative ${idx === 0 ? 'md:w-1/2 h-48 md:h-full' : 'h-48'}`}>
                                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10"></div>
                                    <img 
                                        src={item.image_url || `https://source.unsplash.com/random/800x600/?technology`} 
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                        alt={item.title}
                                    />
                                    <div className="absolute top-4 left-4 z-20">
                                        <span className="px-3 py-1 bg-white/95 backdrop-blur rounded-lg text-xs font-bold text-slate-800 shadow-md">
                                            {item.category}
                                        </span>
                                    </div>
                                </div>
                                
                                <div className={`p-8 flex flex-col justify-center ${idx === 0 ? 'md:w-1/2' : ''}`}>
                                    <div className="text-xs text-gray-400 font-bold mb-3 flex items-center gap-2">
                                        <FaCalendarAlt className="text-sisda-orange" />
                                        {new Date(item.created_at).toLocaleDateString('id-ID')}
                                    </div>
                                    <h3 className={`font-bold text-slate-800 mb-4 group-hover:text-sisda-orange transition-colors line-clamp-2 ${idx === 0 ? 'text-2xl' : 'text-xl'}`}>
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-500 text-sm line-clamp-3 mb-6">
                                        {item.content}
                                    </p>
                                    <span className="text-sisda-orange font-bold text-sm inline-flex items-center gap-2 mt-auto">
                                        Baca Selengkapnya <FaArrowRight className="transform group-hover:translate-x-1 transition-transform" />
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-900 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                    <FaRocket className="text-orange-400 text-5xl mx-auto mb-6 animate-bounce" />
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Sudah Menjadi Bagian Keluarga?</h2>
                    <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
                        Update profilmu sekarang agar mudah ditemukan oleh rekan seangkatan dan perusahaan yang mencari talenta terbaik.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link 
                            to="/login"
                            className="px-8 py-4 bg-sisda-orange text-white font-bold rounded-xl shadow-lg shadow-orange-500/30 hover:bg-orange-600 hover:scale-105 transition-all"
                        >
                            Masuk ke Akun
                        </Link>
                        <Link 
                            to="/register"
                            className="px-8 py-4 bg-white/10 backdrop-blur border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-all"
                        >
                            Daftar Alumni Baru
                        </Link>
                    </div>
                </div>
            </section>

            <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-center md:text-left">
                        <h2 className="text-2xl font-bold tracking-wide text-white mb-1">
                            SiS<span className="text-sisda-orange">DA</span>
                        </h2>
                        <p className="text-xs opacity-60">Sistem Informasi Data Alumni Teknik Informatika</p>
                    </div>
                    <div className="text-xs">
                        &copy; {new Date().getFullYear()} Universitas Lampung. Built with ❤️ by Kelompok 11.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;