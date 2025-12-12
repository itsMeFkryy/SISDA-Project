import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom'; 
import { 
    FaPaperPlane, FaComment, FaHeart, FaRegHeart, 
    FaEllipsisH, FaUserPlus, FaCheck, FaSearch, FaSpinner 
} from 'react-icons/fa';
import toast from 'react-hot-toast';

import { formatDistanceToNow } from 'date-fns';
import { id } from 'date-fns/locale';

const Forum = () => {
    const { user } = useAuth();

    const [posts, setPosts] = useState([]);
    const [suggestions, setSuggestions] = useState([]);

    const [loading, setLoading] = useState(false); 
    const [initialLoading, setInitialLoading] = useState(true); 

    const [activeCommentId, setActiveCommentId] = useState(null); 
    const [commentText, setCommentText] = useState('');

    const [newPost, setNewPost] = useState({ 
        title: '', 
        content: '', 
        forum_category_id: 1 
    });

    useEffect(() => { 
        const fetchData = async () => {
            setInitialLoading(true);
            await Promise.all([loadPosts(), loadSuggestions()]);
            setInitialLoading(false);
        };
        fetchData();
    }, []);

    const loadPosts = async () => {
        try {
            const res = await api.get('/forums');
            const data = Array.isArray(res.data) ? res.data : (res.data.data || []);
            setPosts(data);
        } catch (error) {
            console.error("Gagal load post", error);
        }
    };

    const loadSuggestions = async () => {
        try {
            const res = await api.get('/users/suggestions');
            const data = Array.isArray(res.data) ? res.data : [];
            const usersWithStatus = data.map(u => ({ ...u, is_connected: false }));
            setSuggestions(usersWithStatus);
        } catch (error) {
            console.error("Gagal load saran teman", error);
        }
    };

    const handlePost = async () => {
        if (!newPost.title || !newPost.content) return toast.error("Judul dan isi wajib diisi!");
        
        setLoading(true);
        const toastId = toast.loading('Mengirim postingan...');

        try {
            await api.post('/forums', newPost);
            toast.success('Berhasil diposting!', { id: toastId });
            setNewPost({ title: '', content: '', forum_category_id: 1 });
            loadPosts(); 
        } catch (error) {
            toast.error('Gagal memposting.', { id: toastId });
        } finally {
            setLoading(false);
        }
    };

    const handleLike = async (postId) => {
        setPosts(prevPosts => prevPosts.map(post => {
            if (post.id === postId) {
                return {
                    ...post,
                    is_liked: !post.is_liked,
                    likes_count: post.is_liked ? post.likes_count - 1 : post.likes_count + 1
                };
            }
            return post;
        }));

        try {
            await api.post(`/forums/${postId}/like`);
        } catch (error) {
            console.error("Gagal like", error);
        }
    };

    const toggleComments = (postId) => {
        setActiveCommentId(activeCommentId === postId ? null : postId);
    };

    const submitComment = async (postId) => {
        if (!commentText.trim()) return;
        
        const toastId = toast.loading('Mengirim komentar...');
        try {
            const res = await api.post(`/forums/${postId}/comments`, { content: commentText });
            const newComment = res.data; 

            setPosts(prev => prev.map(p => {
                if(p.id === postId) {
                    return {
                        ...p,
                        comments_count: p.comments_count + 1,
                        comments: p.comments ? [newComment, ...p.comments] : [newComment]
                    }
                }
                return p;
            }));

            setCommentText('');
            toast.success('Komentar terkirim!', { id: toastId });
        } catch (error) {
            toast.error('Gagal komentar', { id: toastId });
        }
    };

    const handleConnect = (userId) => {
        setSuggestions(prev => prev.map(u => 
            u.id === userId ? { ...u, is_connected: true } : u
        ));
        toast.success(`Permintaan koneksi dikirim!`);
    };

    if (initialLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen text-sisda-orange">
                <FaSpinner className="animate-spin text-4xl" />
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in pb-10">

            <div className="lg:col-span-8 space-y-6">

                <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-sisda-orange transform -translate-x-1 group-hover:translate-x-0 transition-transform"></div>
                    <h3 className="font-bold text-gray-700 mb-4 text-lg">Mulai Diskusi Baru</h3>
                    
                    <div className="space-y-4">
                        <div className="flex gap-3">
                             <div className="flex-1">
                                <input 
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-sisda-orange focus:border-transparent outline-none transition-all" 
                                    placeholder="Judul topik diskusi menarik..." 
                                    value={newPost.title}
                                    onChange={e => setNewPost({...newPost, title: e.target.value})}
                                />
                             </div>
                             <div className="w-1/3">
                                <select 
                                    className="w-full h-full bg-gray-50 border border-gray-200 rounded-xl px-4 text-sm focus:ring-2 focus:ring-sisda-orange outline-none cursor-pointer"
                                    value={newPost.forum_category_id}
                                    onChange={e => setNewPost({...newPost, forum_category_id: e.target.value})}
                                >
                                    <option value="1">🌍 General</option>
                                    <option value="2">💼 Loker</option>
                                    <option value="3">☕ Santai</option>
                                </select>
                             </div>
                        </div>

                        <textarea 
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-sisda-orange outline-none resize-none" 
                            placeholder={`Apa yang sedang Anda pikirkan, ${user?.name}? Bagikan ide atau pertanyaan...`} 
                            rows="3"
                            value={newPost.content}
                            onChange={e => setNewPost({...newPost, content: e.target.value})}
                        ></textarea>
                    </div>

                    <div className="flex justify-end pt-4">
                        <button 
                            onClick={handlePost} 
                            disabled={loading}
                            className="px-6 py-2.5 text-sm font-bold text-white bg-sisda-orange hover:bg-orange-600 rounded-xl shadow-lg hover:shadow-orange-500/30 transition-all flex items-center gap-2 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? <FaSpinner className="animate-spin"/> : <FaPaperPlane />} 
                            {loading ? 'Memproses...' : 'Posting Diskusi'}
                        </button>
                    </div>
                </div>

                {posts.length === 0 ? (
                    <div className="bg-white rounded-2xl p-10 text-center border border-dashed border-gray-300">
                        <p className="text-gray-400">Belum ada diskusi. Jadilah yang pertama!</p>
                    </div>
                ) : posts.map(post => (
                    <div key={post.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
                        <div className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center space-x-3">
                                    <img 
                                        src={`https://ui-avatars.com/api/?name=${post.user?.name || 'User'}&background=random&color=fff`} 
                                        className="w-12 h-12 rounded-full border-2 border-white shadow-sm" 
                                        alt="Avatar"
                                    />
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-base">{post.user?.name || 'Alumni'}</h4>
                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                            <span>
                                                {post.created_at 
                                                    ? formatDistanceToNow(new Date(post.created_at), { addSuffix: true, locale: id }) 
                                                    : 'Baru saja'}
                                            </span>
                                            {post.category && (
                                                <>
                                                    <span>•</span>
                                                    <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md font-bold text-[10px] uppercase tracking-wide">
                                                        {post.category.name}
                                                    </span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <button className="text-gray-400 hover:text-gray-600"><FaEllipsisH /></button>
                            </div>

                            <h3 className="text-xl font-extrabold text-slate-800 mb-2 leading-snug">{post.title}</h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-6 whitespace-pre-line">{post.content}</p>

                            <div className="flex items-center gap-6 border-t border-gray-100 pt-4">
                                <button 
                                    onClick={() => handleLike(post.id)}
                                    className={`flex items-center gap-2 text-sm font-semibold transition-colors ${post.is_liked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
                                >
                                    {post.is_liked ? <FaHeart /> : <FaRegHeart />} 
                                    {post.likes_count} Suka
                                </button>
                                
                                <button 
                                    onClick={() => toggleComments(post.id)}
                                    className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-blue-500 transition-colors"
                                >
                                    <FaComment /> {post.comments_count} Komentar
                                </button>
                            </div>
                        </div>

                        {activeCommentId === post.id && (
                            <div className="bg-gray-50 p-6 border-t border-gray-100 animate-fade-in">
                                <div className="flex gap-3 mb-6">
                                    <img src={`https://ui-avatars.com/api/?name=${user?.name}`} className="w-8 h-8 rounded-full" alt="Me"/>
                                    <div className="flex-1 relative">
                                        <input 
                                            className="w-full border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-sisda-orange pr-10"
                                            placeholder="Tulis komentar..."
                                            value={commentText}
                                            onChange={(e) => setCommentText(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && submitComment(post.id)}
                                        />
                                        <button onClick={() => submitComment(post.id)} className="absolute right-3 top-2.5 text-sisda-orange hover:text-orange-700">
                                            <FaPaperPlane className="text-sm"/>
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar">
                                    {post.comments && post.comments.length > 0 ? (
                                        post.comments.map(comment => (
                                            <div key={comment.id} className="flex gap-3">
                                                <img 
                                                    src={`https://ui-avatars.com/api/?name=${comment.user?.name || 'A'}`} 
                                                    className="w-8 h-8 rounded-full" 
                                                    alt="User"
                                                />
                                                <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-gray-200 shadow-sm text-sm">
                                                    <div className="font-bold text-gray-800 text-xs mb-1">{comment.user?.name || 'Alumni'}</div>
                                                    <p className="text-gray-600">{comment.content}</p>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-center text-xs text-gray-400 italic">Belum ada komentar.</p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="lg:col-span-4 space-y-6">
                
                <div className="sticky top-24 space-y-6">

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-gray-800 text-lg">Disarankan untuk Anda</h3>
                            <FaSearch className="text-gray-300" />
                        </div>
                        
                        <div className="space-y-4">
                            {suggestions.length === 0 ? (
                                <div className="text-center py-6 text-sm text-gray-400">
                                    <p>Memuat saran koneksi...</p>
                                </div>
                            ) : suggestions.map(alumni => (
                                <div key={alumni.id} className="flex items-center justify-between group">
                                    <div className="flex items-center gap-3">
                                        <img 
                                            src={alumni.photo_url || `https://ui-avatars.com/api/?name=${alumni.name}&background=random`} 
                                            className="w-10 h-10 rounded-full border border-gray-100 object-cover" 
                                            alt={alumni.name}
                                        />
                                        <div className="min-w-0 flex-1">
                                            <h5 className="text-sm font-bold text-gray-800 line-clamp-1">{alumni.name}</h5>
                                            <p className="text-xs text-gray-500 line-clamp-1">
                                                {alumni.alumni_profile 
                                                    ? `${alumni.alumni_profile.current_job || 'Alumni'} di ${alumni.alumni_profile.company || alumni.alumni_profile.prodi || '-'}`
                                                    : (alumni.email)
                                                }
                                            </p>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => handleConnect(alumni.id)}
                                        disabled={alumni.is_connected}
                                        className={`p-2 rounded-full transition-all duration-300 shrink-0 ${
                                            alumni.is_connected 
                                            ? 'bg-green-100 text-green-600' 
                                            : 'bg-orange-50 text-sisda-orange hover:bg-sisda-orange hover:text-white'
                                        }`}
                                        title={alumni.is_connected ? "Terhubung" : "Connect"}
                                    >
                                        {alumni.is_connected ? <FaCheck size={12}/> : <FaUserPlus size={14}/>}
                                    </button>
                                </div>
                            ))}
                        </div>

                        <Link 
                            to="/alumni"
                            className="block w-full text-center mt-6 text-sm font-bold text-gray-500 hover:text-sisda-orange py-2 border border-dashed border-gray-300 rounded-xl hover:border-sisda-orange transition-all"
                        >
                            Lihat Semua Alumni
                        </Link>
                    </div>

                    <div className="bg-gradient-to-br from-sisda-orange to-orange-600 rounded-2xl p-6 text-white shadow-lg">
                        <h4 className="font-bold text-lg mb-2">Ingin Karir Lebih Baik?</h4>
                        <p className="text-orange-100 text-sm mb-4">Lengkapi profil Anda agar mudah ditemukan oleh recruiter dan rekan alumni lainnya.</p>

                        <Link 
                            to="/profile"
                            className="block text-center bg-white text-sisda-orange text-sm font-bold py-2 px-4 rounded-lg shadow-md hover:bg-gray-50 transition-colors w-full"
                        >
                            Edit Profil Saya
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Forum;