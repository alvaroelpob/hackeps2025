import styles from './HeatmapLegend.module.css';

export default function HeatmapLegend() {
    return (
        <div className={styles.container}>
            <h4 className={styles.title}>Puntuación de Barrios</h4>
            <div className={styles.gradient}>
                <div className={styles.gradientBar} />
                <div className={styles.labels}>
                    <span className={styles.label}>Menos compatible</span>
                    <span className={styles.label}>Más compatible</span>
                </div>
            </div>
            <p className={styles.description}>
                Los colores representan qué tan bien cada barrio se ajusta a tus preferencias.
                Haz clic en un barrio para ver más detalles.
            </p>
        </div>
    );
}
