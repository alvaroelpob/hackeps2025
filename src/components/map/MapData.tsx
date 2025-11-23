'use client';

import { useEffect, useState, useMemo } from 'react';
import { MapContainer, TileLayer, Polygon as LeafletPolygon } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import styles from './MapData.module.css';
import { Neighborhood } from '@/types/neighborhood';
import { useNeighborhoods } from '@/hooks/useNeighborhoods';
import MapController from './MapController';
import { UserPreferences } from '@/types';
import { scoreAllNeighborhoods, getHeatmapColor, getHeatmapBorderColor } from '@/lib/neighborhoodScoring';

interface Props {
    onSelectNeighborhood: (neighborhood: Neighborhood) => void;
    preferences?: UserPreferences | null;
}

export default function MapData({ onSelectNeighborhood, preferences }: Props) {
    const { data: neighborhoods, loading, error } = useNeighborhoods();
    const [mapCenter, setMapCenter] = useState<[number, number]>([34.0522, -118.2437]);
    const [mapZoom, setMapZoom] = useState(10);
    const [selectedNeighborhood, setSelectedNeighborhood] = useState<string | null>(null);

    const neighborhoodScores = useMemo(() => {
        if (!neighborhoods || !preferences) return null;
        
        const scored = scoreAllNeighborhoods(neighborhoods, preferences);
        const scoresMap = new Map(scored.map(s => [s.neighborhood.name, s.score]));
        return scoresMap;
    }, [neighborhoods, preferences]);

    useEffect(() => {
        // @ts-expect-error: _getIconUrl es interno
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
            iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
            iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
        });
    }, []);

    const convertCoordinates = (coords: number[][][]): [number, number][][] => {
        return coords.map(ring => 
            ring.map(([lng, lat]) => [lat, lng] as [number, number])
        );
    };

    const handlePolygonClick = (neighborhood: Neighborhood, center: [number, number]) => {
        setMapCenter(center);
        setMapZoom(13);
        setSelectedNeighborhood(neighborhood.name);
        onSelectNeighborhood(neighborhood);
    };

    if (error) {
        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                color: '#d32f2f',
                fontSize: '1.2rem'
            }}>
                Error cargando barrios: {error}
            </div>
        );
    }

    return (
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            {loading && (
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 1000,
                    background: 'white',
                    padding: '2rem',
                    borderRadius: '12px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                        Cargando barrios de Los Ángeles...
                    </div>
                </div>
            )}

            <MapContainer
                center={[34.0522, -118.2437]}
                zoom={10}
                scrollWheelZoom={true}
                className={styles.mapContainer}
            >
                <MapController center={mapCenter} zoom={mapZoom} />

                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {neighborhoods && neighborhoods.length > 0 && neighborhoods.map((neighborhood, index) => {
                    const coords = convertCoordinates(neighborhood.polygon);
                    const isSelected = selectedNeighborhood === neighborhood.name;
                    
                    const flatCoords = coords[0];
                    const centerLat = flatCoords.reduce((sum, c) => sum + c[0], 0) / flatCoords.length;
                    const centerLng = flatCoords.reduce((sum, c) => sum + c[1], 0) / flatCoords.length;
                    
                    const score = neighborhoodScores?.get(neighborhood.name) ?? null;
                    const useHeatmap = score !== null;
                    
                    let fillColor: string;
                    let borderColor: string;
                    let fillOpacity: number;
                    
                    if (useHeatmap) {
                        fillColor = getHeatmapColor(score, 0.6);
                        borderColor = getHeatmapBorderColor(score);
                        fillOpacity = isSelected ? 0.8 : 0.6;
                    } else {
                        fillColor = '#FF8C00';
                        borderColor = isSelected ? '#D97706' : '#8B4513';
                        fillOpacity = isSelected ? 0.7 : 0.3;
                    }
                    
                    return (
                        <LeafletPolygon
                            key={`${neighborhood.name}-${index}`}
                            positions={coords}
                            pathOptions={{
                                color: borderColor,
                                weight: isSelected ? 3 : useHeatmap ? 2 : 1,
                                fillColor: fillColor,
                                fillOpacity: fillOpacity
                            }}
                            eventHandlers={{
                                click: () => handlePolygonClick(neighborhood, [centerLat, centerLng]),
                                mouseover: (e) => {
                                    const target = e.target;
                                    target.setStyle({
                                        weight: 3,
                                        fillOpacity: useHeatmap ? 0.8 : 0.6
                                    });
                                },
                                mouseout: (e) => {
                                    const target = e.target;
                                    if (selectedNeighborhood !== neighborhood.name) {
                                        target.setStyle({
                                            weight: useHeatmap ? 2 : 1,
                                            fillOpacity: useHeatmap ? 0.6 : 0.3
                                        });
                                    }
                                }
                            }}
                        >
                        </LeafletPolygon>
                    );
                })}
            </MapContainer>
        </div>
    );
}
