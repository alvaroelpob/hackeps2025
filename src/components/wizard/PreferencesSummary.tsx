import { UserPreferences } from '@/types';
import styles from './PreferencesSummary.module.css';

interface Props {
    preferences: UserPreferences;
}

const LIFESTYLE_LABELS: Record<string, string> = {
    parks: '🌳 Parques',
    gyms: '💪 Gimnasios',
    restaurants: '🍽️ Restaurantes',
    shopping: '🛍️ Tiendas',
    education: '🎓 Educación',
    culture: '🎭 Cultura',
};

const PRIORITY_LABELS: Record<string, string> = {
    security: '🔒 Seguridad',
    transport: '🚇 Transporte',
    traffic: '🚗 Tráfico',
    ruido: '🔇 Nivel de Ruido',
};

export default function PreferencesSummary({ preferences }: Props) {
    const hasPriorities = Object.values(preferences.priorities).some(v => v > 0 && v !== 5);
    const hasLifestyle = preferences.lifestyle.length > 0;

    return (
        <div className={styles.container}>
            <h3 className={styles.title}>Tus Preferencias</h3>
            
            <div className={styles.section}>
                <div className={styles.sectionHeader}>
                    <span className={styles.icon}>🏠</span>
                    <strong>Vivienda</strong>
                </div>
                <p className={styles.detail}>
                    {preferences.housingType === 'rent' ? 'Alquiler' : 'Compra'}
                    {' · '}
                    ${preferences.budgetMin.toLocaleString()} - ${preferences.budgetMax.toLocaleString()}
                    {preferences.housingType === 'rent' ? '/mes' : ''}
                </p>
            </div>

            {hasLifestyle && (
                <div className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.icon}>🎯</span>
                        <strong>Estilo de Vida</strong>
                    </div>
                    <div className={styles.chips}>
                        {preferences.lifestyle.map(item => (
                            <span key={item} className={styles.chip}>
                                {LIFESTYLE_LABELS[item] || item}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {hasPriorities && (
                <div className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.icon}>⚖️</span>
                        <strong>Prioridades</strong>
                    </div>
                    <div className={styles.priorities}>
                        {Object.entries(preferences.priorities)
                            .filter(([_, value]) => value > 0 && value !== 5)
                            .sort(([_, a], [__, b]) => b - a)
                            .map(([key, value]) => (
                                <div key={key} className={styles.priority}>
                                    <span className={styles.priorityLabel}>
                                        {PRIORITY_LABELS[key as keyof typeof PRIORITY_LABELS]}
                                    </span>
                                    <div className={styles.priorityBar}>
                                        <div 
                                            className={styles.priorityFill}
                                            style={{ width: `${value * 10}%` }}
                                        />
                                    </div>
                                    <span className={styles.priorityValue}>{value}/10</span>
                                </div>
                            ))}
                    </div>
                    {Object.values(preferences.priorities).every(v => v === 0 || v === 5) && (
                        <p style={{ margin: 0, color: '#999', fontSize: '0.85rem', fontStyle: 'italic' }}>
                            Sin prioridades específicas
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}
