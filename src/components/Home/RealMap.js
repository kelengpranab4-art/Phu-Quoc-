"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect } from 'react';

// Real coordinates for the markers - expanded list
const mapMarkers = [
    {
        id: "duong-dong",
        name: "Duong Dong Town",
        type: "City",
        category: "Hub",
        description: "The vibrant heart of Phu Quoc with night markets and temples.",
        coords: [10.2111, 103.9601],
        color: "#e67e22",
        image: "/images/generated/phu_quoc_night_market_vibrant_1770123769656.png",
        rating: 4.5,
        icon: "Home"
    },
    {
        id: "an-thoi",
        name: "An Thoi Port",
        type: "Port",
        category: "Transport",
        description: "Gateway to the southern archipelago and cable car station.",
        coords: [10.0089, 104.0112],
        color: "#3498db",
        image: "/images/generated/phu_quoc_fishing_village_sunset_v2_1770123801311.png",
        rating: 4.8,
        icon: "Anchor"
    },
    {
        id: "sao-beach",
        name: "Bai Sao Beach",
        type: "Beach",
        category: "Relaxation",
        description: "One of the most beautiful beaches in Asia with pristine white sand.",
        coords: [10.0572, 104.0321],
        color: "#1abc9c",
        image: "/images/generated/phu_quoc_beach_paradise_1770123747693.png",
        rating: 4.9,
        icon: "Palm"
    },
    {
        id: "vin-wonders",
        name: "VinWonders",
        type: "Theme Park",
        category: "Family",
        description: "Vietnam's largest theme park with thrilling rides.",
        coords: [10.3345, 103.8582],
        color: "#9b59b6",
        image: "/images/generated/phu_quoc_hero_luxury_resort_1770123726652.png",
        rating: 4.7,
        icon: "Zap"
    },
    {
        id: "ganh-dau",
        name: "Ganh Dau Cape",
        type: "Viewpoint",
        category: "Nature",
        description: "Northern tip with views of Cambodia across the water.",
        coords: [10.3662, 103.8501],
        color: "#27ae60",
        image: "/images/generated/phu_quoc_beach_paradise_1770123747693.png",
        rating: 4.6,
        icon: "Trees"
    },
    // New locations
    {
        id: "long-beach",
        name: "Long Beach",
        type: "Beach",
        category: "Sunset",
        description: "Famous sunset beach stretching along the west coast.",
        coords: [10.1789, 103.9485],
        color: "#f39c12",
        image: "/images/generated/phu_quoc_beach_paradise_1770123747693.png",
        rating: 4.7,
        icon: "Palm"
    },
    {
        id: "starfish-beach",
        name: "Starfish Beach",
        type: "Beach",
        category: "Nature",
        description: "Shallow waters filled with red starfish - a unique natural wonder.",
        coords: [10.3489, 103.8712],
        color: "#e74c3c",
        image: "/images/generated/phu_quoc_beach_paradise_1770123747693.png",
        rating: 4.5,
        icon: "Star"
    },
    {
        id: "phu-quoc-prison",
        name: "Coconut Tree Prison",
        type: "Museum",
        category: "History",
        description: "Historical war prison museum with powerful exhibits.",
        coords: [10.0234, 104.0156],
        color: "#34495e",
        image: "/images/generated/phu_quoc_fishing_village_sunset_v2_1770123801311.png",
        rating: 4.3,
        icon: "History"
    },
    {
        id: "suoi-tranh",
        name: "Suoi Tranh Waterfall",
        type: "Waterfall",
        category: "Nature",
        description: "Beautiful jungle waterfall with natural swimming pools.",
        coords: [10.1567, 103.9923],
        color: "#2ecc71",
        image: "/images/generated/phu_quoc_beach_paradise_1770123747693.png",
        rating: 4.4,
        icon: "Trees"
    },
    {
        id: "phu-quoc-airport",
        name: "Phu Quoc Airport",
        type: "Airport",
        category: "Transport",
        description: "International airport connecting Phu Quoc to the world.",
        coords: [10.1700, 103.9930],
        color: "#95a5a6",
        image: "/images/generated/phu_quoc_hero_luxury_resort_1770123726652.png",
        rating: 4.2,
        icon: "Plane"
    },
    {
        id: "dinh-cau",
        name: "Dinh Cau Rock Temple",
        type: "Temple",
        category: "Culture",
        description: "Iconic lighthouse temple at the entrance of Duong Dong harbor.",
        coords: [10.2156, 103.9545],
        color: "#c0392b",
        image: "/images/generated/phu_quoc_night_market_vibrant_1770123769656.png",
        rating: 4.6,
        icon: "Temple"
    },
    {
        id: "pepper-farm",
        name: "Phu Quoc Pepper Farm",
        type: "Farm",
        category: "Culture",
        description: "Famous pepper plantations producing world-renowned Phu Quoc pepper.",
        coords: [10.2456, 103.9789],
        color: "#16a085",
        image: "/images/generated/phu_quoc_night_market_vibrant_1770123769656.png",
        rating: 4.4,
        icon: "Farm"
    }
];

// Helper to change center when activeMarker changes
function ChangeView({ center, hoveredMarkerId }) {
    const map = useMap();
    useEffect(() => {
        if (center) {
            map.flyTo(center, 13, {
                duration: 1.5,
                easeLinearity: 0.25
            });
        }
    }, [center, map]);
    return null;
}

export default function RealMap({ activeMarker, onMarkerClick, hoveredMarkerId }) {
    const center = [10.2289, 103.9572];

    const getIconSVG = (iconName) => {
        switch (iconName) {
            case 'Palm': return `<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8s2.46 5 5.5 5c.7 0 1.37-.13 2-.38"></path><path d="M10.29 3.86c.45.34.86.75 1.21 1.21"></path><path d="M11 15c0 2.2-2.24 4-5 4s-5-1.8-5-4 5-4 5-4 5 1.8 5 4z"></path><path d="m11 15 5 5"></path><path d="M22 13c0-1.1-.9-2-2-2s-2 .9-2 2 .9 2 2 2 2-.9 2-2z"></path><path d="M18 13c0-1.1-.9-2-2-2s-2 .9-2 2 .9 2 2 2 2-.9 2-2z"></path></svg>`;
            case 'Anchor': return `<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="3"></circle><line x1="12" y1="8" x2="12" y2="22"></line><path d="M18 12H6"></path><path d="M21 12c0 5-4 9-9 9s-9-4-9-9"></path></svg>`;
            case 'Home': return `<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`;
            case 'Zap': return `<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`;
            case 'Trees': return `<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10-2 3h4l-2-3Z"></path><path d="M14 10V6l-4 4 4 4V10Z"></path></svg>`;
            case 'Star': return `<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
            case 'Plane': return `<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21 3 21 3s-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"></path></svg>`;
            case 'Temple': return `<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20h20"></path><path d="M5 20v-4h14v4"></path><path d="M7 16v-4h10v4"></path><path d="M9 12V7h6v5"></path><path d="M12 7V2"></path></svg>`;
            case 'History': return `<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M12 7v5l4 2"></path></svg>`;
            case 'Farm': return `<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7h6V5a3 3 0 0 0-3-3Z"></path><path d="M12 12v10"></path><path d="M7 12H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-2"></path></svg>`;
            default: return `<circle cx="12" cy="12" r="3" fill="currentColor"></circle>`;
        }
    };

    const createIcon = (marker, isActive, isHovered) => L.divIcon({
        className: 'custom-map-marker',
        html: `
            <div style="
                position: relative;
                width: ${isActive || isHovered ? '40px' : '32px'};
                height: ${isActive || isHovered ? '40px' : '32px'};
                background-color: ${marker.color};
                border-radius: 50% 50% 50% 0;
                transform: rotate(-45deg);
                border: 3px solid white;
                box-shadow: 0 4px 15px rgba(0,0,0,0.25);
                transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
            ">
                <div style="transform: rotate(45deg); color: white; display: flex; align-items: center; justify-content: center;">
                    ${getIconSVG(marker.icon)}
                </div>
            </div>
            ${isActive || isHovered ? `<div style="position: absolute; top: 100%; left: 50%; transform: translateX(-50%); background: black; color: white; padding: 4px 10px; border-radius: 4px; font-size: 10px; font-weight: bold; white-space: nowrap; margin-top: 5px;">${marker.name}</div>` : ''}
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 32]
    });

    return (
        <div style={{ height: '100%', width: '100%', borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.05)' }}>
            <MapContainer
                center={center}
                zoom={11}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={true}
                zoomControl={false}
                doubleClickZoom={true}
                dragging={true}
                minZoom={10}
                maxZoom={16}
            >
                <ZoomControl position="topright" />
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                />

                {mapMarkers.map((marker) => (
                    <Marker
                        key={marker.id}
                        position={marker.coords}
                        icon={createIcon(marker, activeMarker?.id === marker.id, hoveredMarkerId === marker.id)}
                        eventHandlers={{
                            click: () => onMarkerClick(marker)
                        }}
                    />
                ))}

                {activeMarker && (
                    <ChangeView center={mapMarkers.find(m => m.id === activeMarker.id)?.coords} />
                )}
            </MapContainer>
        </div>
    );
}

// Export markers so they can be used in InteractiveMap legend
export { mapMarkers };
