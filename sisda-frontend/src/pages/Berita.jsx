import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { FaCalendarAlt, FaPlus, FaImage, FaTag, FaArrowRight, FaUser } from 'react-icons/fa'; 
import Modal from '../components/UI/Modal';
import toast from 'react-hot-toast';

const Berita = () => {
    const { user } = useAuth();
    const [news, setNews] = useState([]);
  
    const [showModal, setShowModal] = useState(false);
   
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedNews, setSelectedNews] = useState(null);

    const [loading, setLoading] = useState(true);
    
    const [form, setForm] = useState({ title: '', content: '', category: 'Umum', image_url: '' });

    useEffect(() => { loadNews() }, []);
    
    const loadNews = async () => {
        setLoading(true);
        try {
            const res = await api.get('/news');
            setNews(res.data);
        } catch (error) {
            console.error("Gagal memuat berita", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const toastId = toast.loading('Menerbitkan berita...');
        try {
            await api.post('/news', form);
            toast.success('Berita diterbitkan!', { id: toastId });
            setShowModal(false);
            setForm({ title: '', content: '', category: 'Umum', image_url: '' });
            loadNews();
        } catch (error) {
            toast.error('Gagal menerbitkan berita.', { id: toastId });
        } finally {
            setLoading(false);
        }
    };

    const handleReadMore = (item) => {
        setSelectedNews(item);
        setShowDetailModal(true);
    };

    const getCategoryColor = (cat) => {
        switch(cat) {
            case 'Karir': return 'bg-purple-100 text-purple-700';
            case 'Event': return 'bg-orange-100 text-orange-700';
            default: return 'bg-blue-100 text-blue-700';
        }
    };

    if (loading) return (
        <div className="space-y-8 animate-pulse p-4">
            <div className="h-64 bg-gray-200 rounded-3xl w-full"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1,2,3].map(i => <div key={i} className="h-80 bg-gray-200 rounded-2xl"></div>)}
            </div>
        </div>
    );

    return (
        <div className="space-y-10 animate-fade-in pb-12">

            <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Pusat Informasi</h2>
                    <p className="text-slate-500 mt-1">Berita terbaru, agenda, dan peluang karir untuk alumni.</p>
                </div>
                
                {(user?.role === 'admin' || user?.role?.name === 'admin' || user?.role_id === 1) && (
                    <button 
                        onClick={() => setShowModal(true)} 
                        className="bg-sisda-orange text-white px-5 py-2.5 rounded-xl font-bold shadow-lg hover:bg-orange-600 hover:shadow-orange-500/30 transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
                    >
                        <FaPlus /> Tulis Berita
                    </button>
                )}
            </div>

            {news.length > 0 && (
                <div onClick={() => handleReadMore(news[0])} className="relative group overflow-hidden rounded-[2rem] shadow-xl cursor-pointer h-[400px]">
                    <div className="absolute inset-0 bg-slate-900">
                        <img 
                            src={news[0].image_url || `https://source.unsplash.com/random/1200x800/?technology,campus`} 
                            className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700"
                            alt="Featured"
                        />
                    </div>
                    <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block ${getCategoryColor(news[0].category)}`}>
                            {news[0].category}
                        </span>
                        <h1 className="text-3xl md:text-4xl font-black text-white mb-3 leading-tight drop-shadow-lg group-hover:text-blue-200 transition-colors">
                            {news[0].title}
                        </h1>
                        <p className="text-gray-200 line-clamp-2 max-w-2xl text-lg mb-6">
                            {news[0].content}
                        </p>
                        <div className="flex items-center text-white font-bold text-sm gap-2 group-hover:gap-4 transition-all">
                            Baca Selengkapnya <FaArrowRight />
                        </div>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {news.slice(1).map(item => (
                    <div key={item.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
                        <div className="h-56 overflow-hidden relative">
                            <img 
                                src={item.image_url || `https://source.unsplash.com/random/800x600/?${item.category},office`} 
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                alt={item.title}
                            />
                            <div className="absolute top-4 left-4">
                                <span className={`px-3 py-1 rounded-lg text-xs font-bold shadow-md ${getCategoryColor(item.category)}`}>
                                    {item.category}
                                </span>
                            </div>
                        </div>
                        
                        <div className="p-6 flex-1 flex flex-col">
                            <div className="flex items-center gap-2 text-xs text-gray-400 mb-3 font-medium">
                                <FaCalendarAlt /> 
                                <span>{new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                            </div>
                            
                            <h3 className="font-bold text-slate-800 text-xl mb-3 leading-snug group-hover:text-sisda-orange transition-colors line-clamp-2">
                                {item.title}
                            </h3>
                            
                            <p className="text-gray-500 text-sm line-clamp-3 mb-6 flex-1 leading-relaxed">
                                {item.content}
                            </p>

                            <button 
                                onClick={() => handleReadMore(item)}
                                className="text-sisda-orange font-bold text-sm flex items-center gap-2 mt-auto group/btn"
                            >
                                Baca Detail <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {news.length === 0 && !loading && (
                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                    <div className="text-gray-300 text-6xl mb-4 mx-auto block w-fit"><FaTag /></div>
                    <h3 className="text-lg font-bold text-gray-600">Belum ada berita</h3>
                    <p className="text-gray-400 text-sm">Jadilah yang pertama membagikan informasi!</p>
                </div>
            )}

            <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Buat Berita Baru">
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Judul Berita</label>
                        <input className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-sisda-orange focus:border-transparent outline-none" placeholder="Masukkan judul menarik..." value={form.title} onChange={e=>setForm({...form, title:e.target.value})} required/>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Kategori</label>
                            <select className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-sisda-orange outline-none bg-white" value={form.category} onChange={e=>setForm({...form, category:e.target.value})}>
                                <option value="Umum">📢 Umum</option>
                                <option value="Karir">💼 Karir</option>
                                <option value="Event">📅 Event</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Link Gambar</label>
                            <div className="relative">
                                <FaImage className="absolute top-3.5 left-3 text-gray-400"/>
                                <input className="w-full border border-gray-300 pl-10 p-3 rounded-xl focus:ring-2 focus:ring-sisda-orange outline-none" placeholder="https://..." value={form.image_url} onChange={e=>setForm({...form, image_url:e.target.value})}/>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Isi Berita</label>
                        <textarea className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-sisda-orange outline-none min-h-[150px]" placeholder="Tuliskan detail berita disini..." value={form.content} onChange={e=>setForm({...form, content:e.target.value})} required/>
                    </div>

                    <button disabled={loading} className="w-full bg-sisda-orange text-white py-3.5 rounded-xl font-bold hover:bg-orange-600 shadow-lg transition-all transform hover:-translate-y-0.5">
                        {loading ? 'Sedang Menerbitkan...' : 'Terbitkan Berita'}
                    </button>
                </form>
            </Modal>

            <Modal isOpen={showDetailModal} onClose={() => setShowDetailModal(false)} title="Detail Berita">
                {selectedNews && (
                    <div className="space-y-6">
                        <div className="w-full h-64 rounded-xl overflow-hidden shadow-md">
                             <img 
                                src={selectedNews.image_url || `https://source.unsplash.com/random/1200x800/?${selectedNews.category},technology`} 
                                className="w-full h-full object-cover"
                                alt={selectedNews.title}
                            />
                        </div>

                        <div className="flex items-center gap-4 text-sm">
                             <span className={`px-3 py-1 rounded-lg font-bold ${getCategoryColor(selectedNews.category)}`}>
                                {selectedNews.category}
                            </span>
                             <div className="flex items-center gap-2 text-gray-500">
                                <FaCalendarAlt /> 
                                <span>{new Date(selectedNews.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-black text-slate-800 mb-4">{selectedNews.title}</h2>
                            <div className="text-gray-600 leading-relaxed whitespace-pre-wrap text-base">
                                {selectedNews.content}
                            </div>
                        </div>

                         <div className="pt-4 border-t border-gray-100">
                            <button 
                                onClick={() => setShowDetailModal(false)}
                                className="w-full bg-gray-100 text-gray-600 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                )}
            </Modal>

        </div>
    );
};

export default Berita;