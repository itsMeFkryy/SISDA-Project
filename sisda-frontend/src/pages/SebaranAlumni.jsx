import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../api/axios';

import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({ iconUrl: icon, shadowUrl: iconShadow, iconSize: [25,41], iconAnchor: [12,41] });
L.Marker.prototype.options.icon = DefaultIcon;

const SebaranAlumni = () => {
    const [locations, setLocations] = useState([]);

    useEffect(() => {
        api.get('/map-data').then(res => setLocations(res.data));
    }, []);

    return (
        <div className="h-full flex flex-col space-y-4">
            <div>
                <h2 className="text-2xl font-bold text-gray-800">Peta Sebaran Alumni</h2>
                <p className="text-sm text-gray-500">Lokasi tempat alumni bekerja saat ini.</p>
            </div>
            
            <div className="flex-1 min-h-[500px] rounded-xl overflow-hidden shadow-lg border z-0">
                <MapContainer center={[-2.5, 118.0]} zoom={5} style={{ height: '100%', width: '100%' }}>
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; OpenStreetMap'/>
                    
                    {locations.map(item => (
                        <Marker key={item.id} position={[item.latitude, item.longitude]}>
                            <Popup>
                                <div className="text-center">
                                    <strong className="block text-sm">{item.user.name}</strong>
                                    <span className="text-xs text-gray-500">{item.current_job} di {item.company}</span>
                                </div>
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>
        </div>
    );
};
export default SebaranAlumni;