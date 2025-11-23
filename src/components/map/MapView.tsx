'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { Neighborhood } from '@/types/neighborhood';
import { UserPreferences } from '@/types';
import NeighborhoodDetails from './NeighborhoodDetails';
import HeatmapLegend from './HeatmapLegend';

const MapData = dynamic(() => import('./MapData'), {
    ssr: false,
    loading: () => (
        <div style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#f0f0f0',
            color: '#666'
        }}>
            <p>Cargando mapa...</p>
        </div>
    ),
});

interface Props {
    preferences?: UserPreferences | null;
}

export default function MapView({ preferences }: Props) {
    const [selectedNeighborhood, setSelectedNeighborhood] = useState<Neighborhood | null>(null);

    const handleSelectNeighborhood = (neighborhood: Neighborhood) => {
        setSelectedNeighborhood(neighborhood);
    };

    const handleCloseDetails = () => {
        setSelectedNeighborhood(null);
    };

    return (
        <div style={{ display: 'flex', height: '100%', width: '100%', position: 'relative' }}>
            <div style={{ flex: 1, height: '100%', position: 'relative' }}>
                <MapData 
                    onSelectNeighborhood={handleSelectNeighborhood}
                    preferences={preferences}
                />
                
                {/* Mostrar leyenda solo si hay preferencias */}
                {preferences && <HeatmapLegend />}
            </div>

            {selectedNeighborhood && (
                <NeighborhoodDetails
                    neighborhood={selectedNeighborhood}
                    onClose={handleCloseDetails}
                />
            )}
        </div>
    );
}
