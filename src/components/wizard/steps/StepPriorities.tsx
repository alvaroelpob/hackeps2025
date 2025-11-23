import { UserPreferences } from "@/types";
import styles from "./StepPriorities.module.css";

interface Props {
	data: UserPreferences;
	update: (updates: Partial<UserPreferences>) => void;
}

export default function StepPriorities({ data, update }: Props) {
	const handlePriorityChange = (
		key: keyof UserPreferences["priorities"],
		value: number
	) => {
		update({
			priorities: {
				...data.priorities,
				[key]: value,
			},
		});
	};

	const getValueLabel = (value: number) => {
		if (value === 5) return "Neutral";
		return value.toString();
	};

	const getValueStyle = (value: number) => {
		if (value === 5) return { color: "#999", fontWeight: "normal" };
		return {};
	};

	return (
		<div className={styles.container}>
			<p
				style={{
					textAlign: "center",
					color: "#666",
					marginBottom: "0.25rem",
				}}
			>
				Define qué tan importantes son estos factores para ti.
			</p>
			<p
				style={{
					textAlign: "center",
					color: "#999",
					fontSize: "0.9rem",
					marginBottom: ".5rem",
				}}
			>
				💡 Desliza al <strong>centro (5)</strong> si no te importa ese
				factor.
			</p>

			<div className={styles.sliderGroup}>
				<div className={styles.header}>
					<label className={styles.label}>Seguridad Ciudadana</label>
					<span
						className={styles.value}
						style={getValueStyle(data.priorities.security)}
					>
						{getValueLabel(data.priorities.security)}
					</span>
				</div>
				<input
					type="range"
					min="0"
					max="10"
					className={styles.rangeInput}
					value={data.priorities.security}
					onChange={(e) =>
						handlePriorityChange("security", Number(e.target.value))
					}
				/>
				<div className={styles.labels}>
					<span>No importa</span>
					<span style={{ color: "#999" }}>Neutral</span>
					<span>Crítico</span>
				</div>
			</div>

			<div className={styles.sliderGroup}>
				<div className={styles.header}>
					<label className={styles.label}>Transporte Público</label>
					<span
						className={styles.value}
						style={getValueStyle(data.priorities.transport)}
					>
						{getValueLabel(data.priorities.transport)}
					</span>
				</div>
				<input
					type="range"
					min="0"
					max="10"
					className={styles.rangeInput}
					value={data.priorities.transport}
					onChange={(e) =>
						handlePriorityChange(
							"transport",
							Number(e.target.value)
						)
					}
				/>
				<div className={styles.labels}>
					<span>No importa</span>
					<span style={{ color: "#999" }}>Neutral</span>
					<span>Esencial</span>
				</div>
			</div>

			<div className={styles.sliderGroup}>
				<div className={styles.header}>
					<label className={styles.label}>
						Accesibilidad en Coche
					</label>
					<span
						className={styles.value}
						style={getValueStyle(data.priorities.traffic)}
					>
						{getValueLabel(data.priorities.traffic)}
					</span>
				</div>
				<input
					type="range"
					min="0"
					max="10"
					className={styles.rangeInput}
					value={data.priorities.traffic}
					onChange={(e) =>
						handlePriorityChange("traffic", Number(e.target.value))
					}
				/>
				<div className={styles.labels}>
					<span>No importa</span>
					<span style={{ color: "#999" }}>Neutral</span>
					<span>Muy importante</span>
				</div>
			</div>

			<div className={styles.sliderGroup}>
				<div className={styles.header}>
					<label className={styles.label}>Nivel de Ruido</label>
					<span
						className={styles.value}
						style={getValueStyle(data.priorities.ruido)}
					>
						{getValueLabel(data.priorities.ruido)}
					</span>
				</div>
				<input
					type="range"
					min="0"
					max="10"
					className={styles.rangeInput}
					value={data.priorities.ruido}
					onChange={(e) =>
						handlePriorityChange("ruido", Number(e.target.value))
					}
				/>
				<div className={styles.labels}>
					<span>Mucho ruido OK</span>
					<span style={{ color: "#999" }}>Neutral</span>
					<span>Zona tranquila</span>
				</div>
			</div>
		</div>
	);
}
