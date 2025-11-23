import MapView from "@/components/map/MapView";
import styles from "./page.module.css";

export default function ExplorarPage() {
	return (
		<main className={styles.container}>
			<div className={styles.mapWrapper}>
				<MapView />
			</div>
		</main>
	);
}
