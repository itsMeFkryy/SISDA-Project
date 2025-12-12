import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaHome, FaUsers, FaUser, FaSignOutAlt, FaBars, FaBell } from 'react-icons/fa';
import { FaMapMarkedAlt, FaNewspaper, FaComments } from 'react-icons/fa';

const MainLayout = () => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    const menus = [
        { path: '/dashboard', name: 'Dashboard', icon: <FaHome /> },
        { path: '/alumni', name: 'Data Alumni', icon: <FaUsers /> },
        { path: '/map', name: 'Peta Sebaran', icon: <FaMapMarkedAlt /> },
        { path: '/news', name: 'Berita', icon: <FaNewspaper /> },
        { path: '/forum', name: 'Forum', icon: <FaComments /> },
        { path: '/profile', name: 'Profil Saya', icon: <FaUser /> },
    ];

    return (
        <div className="flex h-screen bg-sisda-bg font-sans text-gray-700 overflow-hidden">
            
            {/* SIDEBAR */}
            <aside className="w-64 bg-sisda-dark text-white flex flex-col flex-shrink-0 z-20 hidden md:flex">
                <div className="p-6">
                    <h1 className="text-2xl font-bold tracking-wide">
                        <span className="text-white">SiS</span><span className="text-sisda-orange">DA</span>
                    </h1>
                    <p className="text-xs text-gray-400 mt-1">Sistem Data Alumni</p>
                </div>

                <nav className="flex-1 mt-4 px-2 space-y-1">
                    {menus.map((menu) => {
                        const active = location.pathname.startsWith(menu.path);
                        return (
                            <Link key={menu.path} to={menu.path} 
                                className={`flex items-center px-4 py-3 rounded-md transition-colors group 
                                ${active ? 'bg-sisda-darkLight text-white border-l-4 border-sisda-orange' : 'text-gray-400 hover:bg-sisda-darkLight hover:text-white'}`}>
                                <span className={`mr-3 text-sm ${active ? 'text-sky-400' : ''}`}>{menu.icon}</span>
                                <span className="text-sm font-medium">{menu.name}</span>
                            </Link>
                        )
                    })}
                </nav>

                <div className="p-4 mt-auto border-t border-gray-800">
                    <button onClick={handleLogout} className="flex items-center px-4 py-2 text-gray-400 hover:text-white transition-colors w-full">
                        <FaSignOutAlt className="mr-3 text-sm" />
                        <span className="text-sm font-medium">Keluar</span>
                    </button>
                </div>
            </aside>

            <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
                
                <header className="h-16 bg-white shadow-sm flex items-center justify-between px-8 z-10 flex-shrink-0">
                    <div className="text-gray-500"><FaBars className="md:hidden" /></div>
                    
                    <div className="flex items-center space-x-6">
                        <button className="relative text-gray-500 hover:text-gray-700">
                            <FaBell className="text-xl" />
                            <span className="absolute -top-1 -right-1 bg-sisda-orange text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">3</span>
                        </button>
                        
                        <div className="flex items-center space-x-3 cursor-pointer">
                            <img src={user?.photo_url || "https://ui-avatars.com/api/?name=" + (user?.name || 'Admin')} alt="Profile" className="w-9 h-9 rounded-full border border-gray-200" />
                            <div className="hidden md:block text-right leading-tight">
                                <div className="text-sm font-bold text-gray-800">{user?.name}</div>
                                <div className="text-xs text-gray-500">
                                    {user?.role?.name === 'admin' || user?.role_id === 1 ? 'Administrator' : 'Alumni'}
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-sisda-bg p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default MainLayout;