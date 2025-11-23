'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import MapView from '@/components/map/MapView';
import PreferencesSummary from '@/components/wizard/PreferencesSummary';
import { UserPreferences } from '@/types';
import styles from './page.module.css';

export default function ResultsPage() {
    const router = useRouter();
    const [preferences, setPreferences] = useState<UserPreferences | null>(null);

    useEffect(() => {
        const stored = sessionStorage.getItem('userPreferences');
        
        if (!stored) {
            router.push('/encuentra-tu-casa');
            return;
        }

        try {
            const parsed = JSON.parse(stored) as UserPreferences;
            setPreferences(parsed);
        } catch (error) {
            console.error('Error parsing preferences:', error);
            router.push('/encuentra-tu-casa');
        }
    }, [router]);

    if (!preferences) {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'var(--bg-surface)'
            }}>
                <p style={{ color: '#666', fontSize: '1.1rem' }}>Cargando resultados...</p>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.sidebar}>
                <div className={styles.header}>
                    <button 
                        className={styles.backButton}
                        onClick={() => router.push('/encuentra-tu-casa')}
                    >
                        ← Volver al formulario
                    </button>
                    <h1 className={styles.title}>Resultados de tu Búsqueda</h1>
                    <p className={styles.subtitle}>
                        Hemos analizado todos los barrios de Los Ángeles según tus preferencias
                    </p>
                </div>
                
                <PreferencesSummary preferences={preferences} />
            </div>
            
            <div className={styles.mapArea}>
                <MapView preferences={preferences} />
            </div>
        </div>
    );
}
