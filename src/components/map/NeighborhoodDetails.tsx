import { Neighborhood } from '@/types/neighborhood';
import styles from './NeighborhoodDetails.module.css';

interface Props {
    neighborhood: Neighborhood | null;
    onClose: () => void;
}

export default function NeighborhoodDetails({ neighborhood, onClose }: Props) {
    if (!neighborhood) {
        return null;
    }

    return (
        <aside className={styles.sidebar}>
            <header className={styles.header}>
                <h2 className={styles.title}>{neighborhood.name}</h2>
            </header>

            {/* Vivienda */}
            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>🏠 Vivienda</h3>
                <div className={styles.statCard}>
                    <span className={styles.statValue}>${neighborhood.housing.averageRentPrice.toLocaleString()}</span>
                    <span className={styles.statLabel}>Alquiler Promedio</span>
                </div>
                <div className={styles.statCard}>
                    <span className={styles.statValue}>${neighborhood.housing.averageBuyPrice.toLocaleString()}</span>
                    <span className={styles.statLabel}>Precio de Compra Promedio</span>
                </div>
            </section>

            {/* Demografía */}
            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>👥 Demografía</h3>
                <ul className={styles.list}>
                    <li className={styles.listItem}>
                        <span>Densidad</span>
                        <strong>{neighborhood.demographics.density.toLocaleString()} /km²</strong>
                    </li>
                    <li className={styles.listItem}>
                        <span>Población</span>
                        <strong>{neighborhood.demographics.population.toLocaleString()}</strong>
                    </li>
                    <li className={styles.listItem}>
                        <span>Edad Mediana</span>
                        <strong>{neighborhood.demographics.medianAge} años</strong>
                    </li>
                    <li className={styles.listItem}>
                        <span>Ingreso Mediano</span>
                        <strong>{neighborhood.demographics.medianIncome === -1 ? "Unknown" : `$${neighborhood.demographics.medianIncome.toLocaleString()}`}</strong>
                    </li>
                </ul>
            </section>

            {/* Estilo de Vida */}
            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>🌳 Estilo de Vida</h3>
                <div className={styles.statGrid}>
                    <div className={styles.statCard}>
                        <span className={styles.statValue}>{neighborhood.lifestyle.restaurants}</span>
                        <span className={styles.statLabel}>Restaurantes</span>
                    </div>
                    <div className={styles.statCard}>
                        <span className={styles.statValue}>{neighborhood.lifestyle.parks}</span>
                        <span className={styles.statLabel}>Parques</span>
                    </div>
                    <div className={styles.statCard}>
                        <span className={styles.statValue}>{neighborhood.lifestyle.gyms}</span>
                        <span className={styles.statLabel}>Gimnasios</span>
                    </div>
                    <div className={styles.statCard}>
                        <span className={styles.statValue}>{neighborhood.lifestyle.shops}</span>
                        <span className={styles.statLabel}>Tiendas</span>
                    </div>
                    {neighborhood.lifestyle.education !== undefined && (
                        <div className={styles.statCard}>
                            <span className={styles.statValue}>{neighborhood.lifestyle.education}</span>
                            <span className={styles.statLabel}>Educación</span>
                        </div>
                    )}
                </div>
                <div className={styles.statCard} style={{ marginTop: '0.5rem' }}>
                    <span className={styles.statValue}>
                        {neighborhood.lifestyle.ruido === 'Leve' ? '🔇 Leve' : 
                         neighborhood.lifestyle.ruido === 'Moderado' ? '🔉 Moderado' : 
                         '🔊 Intenso'}
                    </span>
                    <span className={styles.statLabel}>Nivel de Ruido</span>
                </div>
            </section>

            {/* Movilidad */}
            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>🚌 Movilidad</h3>
                <ul className={styles.list}>
                    <li className={styles.listItem}>
                        <span>Paradas de Bus</span>
                        <strong>{neighborhood.mobility.bus_stops}</strong>
                    </li>
                    <li className={styles.listItem}>
                        <span>Estaciones de Metro</span>
                        <strong>{neighborhood.mobility.metro_stops}</strong>
                    </li>
                </ul>
            </section>

            {/* Seguridad */}
            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>🛡️ Seguridad</h3>
                <div className={styles.statCard}>
                    <span className={styles.statValue}>{neighborhood.safety.safetyLevel}/5</span>
                    <span className={styles.statLabel}>Nivel de Seguridad</span>
                </div>
            </section>
        </aside>
    );
}
