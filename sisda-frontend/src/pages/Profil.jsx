import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

import { FaSave, FaMapMarkerAlt, FaQrcode, FaDownload, FaPen, FaSpinner, FaUserCircle } from 'react-icons/fa';
import toast from 'react-hot-toast'; 

import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { QRCodeCanvas } from 'qrcode.react';
import Modal from '../components/UI/Modal';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Icon Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({ iconUrl: icon, shadowUrl: iconShadow, iconSize: [25, 41], iconAnchor: [12, 41] });
L.Marker.prototype.options.icon = DefaultIcon;

// Komponen Marker Peta
function LocationMarker({ position, setPosition }) {
    useMapEvents({
        click(e) { 
            setPosition(e.latlng); 
            toast.success("Titik lokasi dipilih!"); 
        },
    });
    return position ? <Marker position={position} /> : null;
}

const Profil = () => {
    const { user } = useAuth();
    
    // State Data
    const [loading, setLoading] = useState(false);
    const [showQR, setShowQR] = useState(false);
    const [form, setForm] = useState({});
    const [position, setPosition] = useState(null);

    // State Gambar
    const fileInputRef = useRef(null);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    const profileUrl = `${window.location.origin}/alumni/${user?.id}`;

    // --- LOAD DATA ---
    useEffect(() => {
        if (user) {
            const profile = user.alumni_profile || {};
            setForm({
                name: user.name,
                email: user.email,
                phone: profile.phone || '',
                nim: profile.nim || '',
                prodi: profile.prodi || '',
                graduation_year: profile.graduation_year || '',
                current_job: profile.current_job || '',
                company: profile.company || '',
                address: profile.address || '',
            });
            if (profile.latitude && profile.longitude) {
                setPosition({ lat: parseFloat(profile.latitude), lng: parseFloat(profile.longitude) });
            }
        }
    }, [user]);

    // --- HANDLE GAMBAR ---
    const handleImageClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validasi ukuran (misal max 2MB)
            if (file.size > 2 * 1024 * 1024) {
                toast.error("Ukuran file terlalu besar! Maksimal 2MB.");
                return;
            }
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
            toast.success("Foto dipilih. Jangan lupa klik Simpan!");
        }
    };

    // --- HANDLE SIMPAN ---
    const handleSave = async (e) => {
        e.preventDefault();
        
        const toastId = toast.loading('Menyimpan perubahan profil...');
        setLoading(true);

        try {
            const formData = new FormData();

            Object.keys(form).forEach(key => {
                formData.append(key, form[key]);
            });

            if (position) {
                formData.append('latitude', position.lat);
                formData.append('longitude', position.lng);
            }

            if (imageFile) {
                formData.append('photo', imageFile);
            }

            await api.post('/profile', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            toast.success('Profil berhasil diperbarui!', { id: toastId });

            setTimeout(() => {
                window.location.reload();
            }, 1500);

        } catch (error) {
            console.error(error);
            toast.error('Gagal menyimpan. Cek koneksi atau data input.', { id: toastId });
            setLoading(false);
        }
    };

    // --- GET GPS ---
    const handleGetLocation = () => {
        const toastId = toast.loading("Mencari lokasi GPS...");
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((pos) => {
                setPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude });
                toast.success("Lokasi GPS ditemukan!", { id: toastId });
            }, () => {
                toast.error("Gagal mengambil GPS. Pastikan izin lokasi aktif.", { id: toastId });
            });
        } else { 
            toast.error("Browser tidak support GPS", { id: toastId }); 
        }
    };

    // --- DOWNLOAD QR ---
    const downloadQR = () => {
        const canvas = document.getElementById("qr-code-canvas");
        const pngUrl = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");
        let downloadLink = document.createElement("a");
        downloadLink.href = pngUrl;
        downloadLink.download = `QR_${user.name}.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        toast.success("QR Code berhasil diunduh!");
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6 animate-fade-in pb-10">
            
            {/* HAPUS <Toaster /> DARI SINI AGAR TIDAK DOUBLE */}

            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    <FaUserCircle className="text-sisda-orange"/> Profil Saya
                </h2>
                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    {user?.role === 'admin' ? 'Administrator' : 'Alumni'}
                </span>
            </div>

            {/* Input File Hidden */}
            <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*"
            />

            {/* MODAL QR CODE */}
            <Modal isOpen={showQR} onClose={() => setShowQR(false)} title="QR Code Alumni">
                <div className="flex flex-col items-center space-y-6 text-center">
                    <div className="p-4 border-4 border-sisda-orange rounded-2xl bg-white shadow-inner">
                        <QRCodeCanvas id="qr-code-canvas" value={profileUrl} size={200} level={"H"} includeMargin={true} />
                    </div>
                    <div>
                        <p className="font-bold text-lg text-gray-800">{user?.name}</p>
                        <p className="text-sm text-gray-500">Scan untuk melihat profil profesional</p>
                    </div>
                    <button onClick={downloadQR} className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-sisda-dark text-white rounded-xl hover:bg-gray-800 transition shadow-lg">
                        <FaDownload /> Simpan Gambar QR
                    </button>
                </div>
            </Modal>

            {/* GRID LAYOUT */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* --- BAGIAN KIRI: FOTO & SUMMARY --- */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center relative overflow-hidden group">
                        {/* Hiasan background atas */}
                        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-orange-50 to-white z-0"></div>

                        <div className="relative z-10 inline-block mb-4">
                            <div className="w-40 h-40 rounded-full p-1 bg-gradient-to-br from-sisda-orange to-yellow-400 shadow-lg mx-auto">
                                <img 
                                    src={imagePreview || user?.photo_url || `https://ui-avatars.com/api/?name=${user?.name}&background=random&size=200`} 
                                    className="w-full h-full rounded-full object-cover border-4 border-white bg-white" 
                                    alt="Profile"
                                />
                            </div>
                            
                            {/* Tombol Edit Foto */}
                            <div 
                                onClick={handleImageClick}
                                className="absolute bottom-2 right-2 bg-white text-gray-700 p-2.5 rounded-full shadow-md cursor-pointer hover:bg-sisda-orange hover:text-white transition-all border border-gray-200"
                                title="Ganti Foto Profil"
                            >
                                <FaPen size={14}/>
                            </div>
                        </div>

                        <div className="relative z-10">
                            <h3 className="text-xl font-bold text-gray-800">{user?.name}</h3>
                            <p className="text-sm text-gray-500 mb-6">{user?.email}</p>
                            
                            <button 
                                onClick={() => setShowQR(true)} 
                                className="w-full px-4 py-3 bg-white border-2 border-sisda-dark text-sisda-dark text-sm font-bold rounded-xl hover:bg-sisda-dark hover:text-white transition-all flex items-center justify-center gap-2 shadow-sm"
                            >
                                <FaQrcode /> Tampilkan QR Code
                            </button>
                        </div>
                    </div>
                </div>

                {/* --- BAGIAN KANAN: FORM EDIT --- */}
                <div className="lg:col-span-8">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <form onSubmit={handleSave} className="space-y-6">
                            
                            {/* Section 1 */}
                            <div>
                                <h3 className="text-lg font-bold text-gray-700 border-b border-gray-100 pb-3 mb-4">Informasi Pribadi</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Nama Lengkap</label>
                                        <input className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-sisda-orange focus:border-transparent outline-none transition-all" value={form.name || ''} onChange={e => setForm({...form, name: e.target.value})} required />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">No. Handphone</label>
                                        <input className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-sisda-orange focus:border-transparent outline-none transition-all" value={form.phone || ''} onChange={e => setForm({...form, phone: e.target.value})} placeholder="08..." />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">NIM</label>
                                        <input className="w-full border border-gray-200 p-3 rounded-xl bg-gray-50 text-gray-600 cursor-not-allowed" value={form.nim || ''} readOnly title="NIM tidak dapat diubah" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Tahun Lulus</label>
                                        <input type="number" className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-sisda-orange outline-none" value={form.graduation_year || ''} onChange={e => setForm({...form, graduation_year: e.target.value})} />
                                    </div>
                                </div>
                            </div>

                            {/* Section 2 */}
                            <div>
                                <h3 className="text-lg font-bold text-gray-700 border-b border-gray-100 pb-3 mb-4 pt-2">Karir & Pekerjaan</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Pekerjaan Saat Ini</label>
                                        <input className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-sisda-orange outline-none" value={form.current_job || ''} onChange={e => setForm({...form, current_job: e.target.value})} placeholder="Contoh: Software Engineer" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Perusahaan / Instansi</label>
                                        <input className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-sisda-orange outline-none" value={form.company || ''} onChange={e => setForm({...form, company: e.target.value})} placeholder="Contoh: PT. Teknologi Maju" />
                                    </div>
                                </div>
                            </div>

                            {/* Section 3: Lokasi & Peta */}
                            <div>
                                <h3 className="text-lg font-bold text-gray-700 border-b border-gray-100 pb-3 mb-4 pt-2">Lokasi Domisili</h3>
                                <textarea className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-sisda-orange outline-none mb-4" rows="2" value={form.address || ''} onChange={e => setForm({...form, address: e.target.value})} placeholder="Alamat lengkap..." />

                                <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                                    <div className="flex justify-between items-center mb-3">
                                        <label className="text-xs font-bold text-blue-800 uppercase flex items-center gap-1">
                                            <FaMapMarkerAlt /> Pin Lokasi Anda
                                        </label>
                                        <button type="button" onClick={handleGetLocation} className="text-xs bg-white text-blue-600 border border-blue-200 px-3 py-1.5 rounded-lg hover:bg-blue-600 hover:text-white transition-colors flex items-center gap-1 shadow-sm font-semibold">
                                            Ambil Posisi GPS Saat Ini
                                        </button>
                                    </div>
                                    <div className="h-72 bg-gray-200 rounded-xl overflow-hidden border border-gray-300 relative z-0 shadow-inner">
                                        <MapContainer center={position ? [position.lat, position.lng] : [-6.200, 106.816]} zoom={position ? 13 : 5} style={{ height: '100%', width: '100%' }}>
                                            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                            <LocationMarker position={position} setPosition={setPosition} />
                                        </MapContainer>
                                    </div>
                                    <div className="flex gap-3 mt-3 opacity-75">
                                        <input className="w-1/2 text-[10px] border p-2 rounded-lg bg-white text-gray-500" value={position?.lat || ''} placeholder="Latitude" readOnly />
                                        <input className="w-1/2 text-[10px] border p-2 rounded-lg bg-white text-gray-500" value={position?.lng || ''} placeholder="Longitude" readOnly />
                                    </div>
                                </div>
                            </div>

                            {/* Footer Actions */}
                            <div className="flex justify-end pt-6 border-t border-gray-100">
                                <button 
                                    type="submit" 
                                    disabled={loading} 
                                    className="bg-sisda-orange text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 shadow-lg shadow-orange-200 flex items-center gap-3 transform hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? <FaSpinner className="animate-spin"/> : <FaSave />} 
                                    {loading ? 'Menyimpan...' : 'SIMPAN PERUBAHAN'}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profil;