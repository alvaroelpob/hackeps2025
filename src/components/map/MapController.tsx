'use client';

import { useEffect } from 'react';
import { useMap } from 'react-leaflet';

interface Props {
    center: [number, number];
    zoom: number;
}

export default function MapController({ center, zoom }: Props) {
    const map = useMap();

    useEffect(() => {
        map.flyTo(center, zoom, {
            duration: .75, 
            easeLinearity: 0.25,
        });
    }, [center, zoom, map]);

    return null;
}
