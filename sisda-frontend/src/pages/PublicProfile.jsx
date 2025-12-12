import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { FaArrowLeft, FaEnvelope, FaPhone, FaMapMarkerAlt, FaBriefcase, FaBuilding, FaGraduationCap, FaCheckCircle, FaUserTie } from 'react-icons/fa';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({ iconUrl: icon, shadowUrl: iconShadow, iconSize: [25, 41], iconAnchor: [12, 41] });
L.Marker.prototype.options.icon = DefaultIcon;

const PublicProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [alumni, setAlumni] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAlumni = async () => {
            try {
                const res = await api.get(`/alumni/${id}`);
                setAlumni(res.data);
            } catch (error) {
                console.error("Error loading profile", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAlumni();
    }, [id]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="animate-pulse flex flex-col items-center">
                <div className="h-12 w-12 bg-gray-300 rounded-full mb-4"></div>
                <div className="h-4 bg-gray-300 rounded w-32"></div>
            </div>
        </div>
    );

    if (!alumni) return <div className="text-center py-20 text-gray-500">Alumni tidak ditemukan.</div>;

    const profile = alumni.alumni_profile || {};

    return (
        <div className="min-h-screen bg-gray-50 animate-fade-in pb-20">

            <div className="h-64 bg-gradient-to-r from-[#0f172a] to-[#1e3a8a] relative">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-start pt-8">
                    <button 
                        onClick={() => navigate(-1)} 
                        className="flex items-center gap-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg transition-all"
                    >
                        <FaArrowLeft /> Kembali
                    </button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                            <div className="p-8 text-center">
                                <div className="relative inline-block">
                                    <img 
                                        src={alumni.photo_url || `https://ui-avatars.com/api/?name=${alumni.name}&background=random&size=200`} 
                                        className="w-40 h-40 rounded-full border-4 border-white shadow-lg object-cover mx-auto"
                                        alt={alumni.name}
                                    />
                                    {profile.status === 'verified' && (
                                        <div className="absolute bottom-2 right-2 bg-blue-500 text-white p-2 rounded-full border-2 border-white shadow-sm" title="Terverifikasi">
                                            <FaCheckCircle />
                                        </div>
                                    )}
                                </div>
                                
                                <h1 className="mt-4 text-2xl font-bold text-gray-900">{alumni.name}</h1>
                                <p className="text-blue-600 font-medium text-sm mt-1">{profile.email}</p>
                                
                                <div className="mt-6 flex flex-wrap justify-center gap-2">
                                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full uppercase tracking-wide">
                                        Angkatan {profile.graduation_year || '-'}
                                    </span>
                                    <span className="px-3 py-1 bg-orange-50 text-orange-600 text-xs font-bold rounded-full uppercase tracking-wide">
                                        Teknik Informatika
                                    </span>
                                </div>
                            </div>

                            <div className="bg-gray-50 p-6 border-t border-gray-100 space-y-4">
                                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Informasi Kontak</h3>
                                
                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 bg-white text-blue-500 rounded-lg flex items-center justify-center shadow-sm group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                        <FaEnvelope />
                                    </div>
                                    <div className="flex-1 overflow-hidden">
                                        <p className="text-xs text-gray-400">Email</p>
                                        <p className="text-sm font-semibold text-gray-700 truncate" title={alumni.email}>{alumni.email}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 bg-white text-green-500 rounded-lg flex items-center justify-center shadow-sm group-hover:bg-green-500 group-hover:text-white transition-colors">
                                        <FaPhone />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400">Telepon</p>
                                        <p className="text-sm font-semibold text-gray-700">{profile.phone || '-'}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 bg-white text-red-500 rounded-lg flex items-center justify-center shadow-sm group-hover:bg-red-500 group-hover:text-white transition-colors">
                                        <FaMapMarkerAlt />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400">Domisili</p>
                                        <p className="text-sm font-semibold text-gray-700">{profile.address || '-'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2 space-y-8 pt-0 lg:pt-12">

                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                            <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                                <span className="w-1 h-6 bg-sisda-orange rounded-full"></span>
                                Informasi Pekerjaan
                            </h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-6 bg-gradient-to-br from-blue-50 to-white rounded-xl border border-blue-100 flex items-start gap-4 transition-transform hover:-translate-y-1">
                                    <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                                        <FaUserTie size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-blue-400 uppercase mb-1">Posisi / Jabatan</p>
                                        <p className="text-lg font-bold text-gray-800">{profile.current_job || 'Belum diisi'}</p>
                                    </div>
                                </div>

                                <div className="p-6 bg-gradient-to-br from-purple-50 to-white rounded-xl border border-purple-100 flex items-start gap-4 transition-transform hover:-translate-y-1">
                                    <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                                        <FaBuilding size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-purple-400 uppercase mb-1">Perusahaan / Instansi</p>
                                        <p className="text-lg font-bold text-gray-800">{profile.company || 'Belum diisi'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                                    <span className="w-1 h-6 bg-green-500 rounded-full"></span>
                                    Lokasi Kantor
                                </h3>
                                {profile.latitude && (
                                    <span className="text-xs bg-green-50 text-green-600 px-3 py-1 rounded-full font-bold">
                                        Koordinat Tersedia
                                    </span>
                                )}
                            </div>

                            {profile.latitude && profile.longitude ? (
                                <div className="h-80 rounded-2xl overflow-hidden shadow-inner border border-gray-200 z-0 relative">
                                    <MapContainer center={[profile.latitude, profile.longitude]} zoom={13} style={{ height: '100%', width: '100%' }}>
                                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                        <Marker position={[profile.latitude, profile.longitude]}>
                                            <Popup className="font-sans">
                                                <strong className="text-blue-600">{alumni.name}</strong><br/>
                                                {profile.current_job} di {profile.company}
                                            </Popup>
                                        </Marker>
                                    </MapContainer>
                                </div>
                            ) : (
                                <div className="h-64 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400">
                                    <FaMapMarkerAlt size={48} className="mb-4 opacity-20" />
                                    <p className="text-sm font-medium">Alumni belum menyematkan lokasi kantor.</p>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default PublicProfile;