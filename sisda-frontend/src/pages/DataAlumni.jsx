import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import api from '../api/axios';
import { useAuth } from '../context/AuthContext'; 
import { FaSearch, FaBriefcase, FaGraduationCap, FaPlus, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import Modal from '../components/UI/Modal';
import toast from 'react-hot-toast';

const DataAlumni = () => {
    const { user } = useAuth();
    const navigate = useNavigate(); 
    const [alumni, setAlumni] = useState([]);

    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);

    const [showModal, setShowModal] = useState(false);
    const [newAlumni, setNewAlumni] = useState({ name: '', email: '', nim: '', prodi: 'Teknik Informatika', graduation_year: '' });

    useEffect(() => {
        const fetch = async () => {
            setLoading(true);
            try {
                const res = await api.get(`/alumni?search=${search}&page=${page}`);
                setAlumni(res.data.data);
                setTotalPages(res.data.last_page);
            } catch(e) { console.error(e); } 
            finally { setLoading(false); }
        };
        const timer = setTimeout(fetch, 500);
        return () => clearTimeout(timer);
    }, [search, page]); 

    const handleAddAlumni = async (e) => {
        e.preventDefault();
        const toastId = toast.loading('Mendaftarkan alumni...');
        try {
            await api.post('/alumni', newAlumni);
            toast.success('Alumni berhasil ditambahkan!', { id: toastId });
            setShowModal(false);
            setNewAlumni({ name: '', email: '', nim: '', prodi: 'Teknik Informatika', graduation_year: '' });
            window.location.reload(); 
        } catch (error) {
            const msg = error.response?.data?.message || 'Gagal menambahkan data.';
            toast.error(msg, { id: toastId });
        }
    };

    return (
        <div className="space-y-6 animate-fade-in pb-10">
            <div className="flex justify-between items-center flex-wrap gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Direktori Alumni</h2>
                    <p className="text-sm text-gray-500">Keluarga Besar Teknik Informatika</p>
                </div>

                {(user?.role === 'admin' || user?.role?.name === 'admin' || user?.role_id === 1) && (
                    <button 
                        onClick={() => setShowModal(true)} 
                        className="bg-sisda-orange text-white px-5 py-2.5 rounded-lg font-bold hover:bg-orange-600 transition shadow-lg flex items-center gap-2"
                    >
                        <FaPlus /> Input Alumni Baru
                    </button>
                )}
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="relative w-full">
                    <FaSearch className="absolute left-4 top-3.5 text-gray-400"/>
                    <input 
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border-transparent focus:bg-white border focus:border-sisda-orange rounded-lg text-sm transition-all outline-none"
                        placeholder="Cari berdasarkan nama atau angkatan..."
                        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                    />
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[1,2,3,4].map(i => <div key={i} className="h-64 bg-gray-200 rounded-xl animate-pulse"></div>)}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {alumni.length > 0 ? alumni.map((item) => (
                        <div key={item.id} className="group bg-white rounded-xl shadow-md hover:shadow-xl p-6 text-center border-t-4 border-sisda-orange transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-orange-50 to-transparent opacity-50"></div>

                            <div className="relative w-24 h-24 mx-auto mb-4 z-10">
                                <img 
                                    src={item.photo_url || `https://ui-avatars.com/api/?name=${item.name}&background=random&size=128`} 
                                    className="w-full h-full rounded-full border-4 border-white shadow-md object-cover"
                                    alt={item.name}
                                />
                            </div>
                            
                            <h3 className="font-bold text-lg text-gray-800 truncate px-2">{item.name}</h3>
                            <div className="flex items-center justify-center gap-1 text-xs text-gray-500 mb-4 mt-1">
                                <FaGraduationCap />
                                <span className="uppercase tracking-wide font-semibold">Angkatan {item.alumni_profile?.graduation_year || '?'}</span>
                            </div>
                            
                            <div className="bg-blue-50 p-3 rounded-lg mb-4 min-h-[64px] flex flex-col justify-center">
                                <p className="font-bold text-blue-700 text-xs truncate">
                                    {item.alumni_profile?.current_job || 'Belum Mengisi'}
                                </p>
                                <p className="text-gray-500 truncate text-xs mt-1">
                                    {item.alumni_profile?.company || '-'}
                                </p>
                            </div>
 
                            <button 
                                onClick={() => navigate(`/alumni/${item.id}`)}
                                className="w-full py-2 text-xs font-bold text-sisda-orange border border-sisda-orange rounded-lg hover:bg-sisda-orange hover:text-white transition-colors uppercase tracking-wider"
                            >
                                Lihat Profil
                            </button>
                        </div>
                    )) : (
                        <div className="col-span-4 text-center py-16 text-gray-500">Data Tidak Ditemukan</div>
                    )}
                </div>
            )}

            {alumni.length > 0 && (
                <div className="flex justify-center items-center space-x-4 pt-4">
                    <button disabled={page === 1} onClick={() => setPage(page - 1)} className="p-3 bg-white border rounded-full hover:bg-gray-100 disabled:opacity-50"><FaChevronLeft /></button>
                    <span className="font-semibold text-gray-700 text-sm">Halaman {page} dari {totalPages}</span>
                    <button disabled={page === totalPages} onClick={() => setPage(page + 1)} className="p-3 bg-white border rounded-full hover:bg-gray-100 disabled:opacity-50"><FaChevronRight /></button>
                </div>
            )}

            <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Registrasi Alumni Baru">
                <form onSubmit={handleAddAlumni} className="space-y-4">
                    <input className="w-full border p-2.5 rounded-lg text-sm" placeholder="Nama Lengkap" value={newAlumni.name} onChange={e=>setNewAlumni({...newAlumni, name:e.target.value})} required />
                    <input className="w-full border p-2.5 rounded-lg text-sm" placeholder="Email" type="email" value={newAlumni.email} onChange={e=>setNewAlumni({...newAlumni, email:e.target.value})} required />
                    <div className="grid grid-cols-2 gap-4">
                        <input className="w-full border p-2.5 rounded-lg text-sm" placeholder="NIM" value={newAlumni.nim} onChange={e=>setNewAlumni({...newAlumni, nim:e.target.value})} required />
                        <input className="w-full border p-2.5 rounded-lg text-sm" placeholder="Tahun Lulus" type="number" value={newAlumni.graduation_year} onChange={e=>setNewAlumni({...newAlumni, graduation_year:e.target.value})} required />
                    </div>
                    <input value="Teknik Informatika" readOnly className="w-full border p-2.5 rounded-lg text-sm bg-gray-100 text-gray-500 cursor-not-allowed" />
                    
                    <button className="w-full bg-sisda-orange text-white py-3 rounded-lg font-bold hover:bg-orange-600 shadow-md">Simpan Data</button>
                </form>
            </Modal>
        </div>
    );
};

export default DataAlumni;