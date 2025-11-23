import { UserPreferences } from "@/types";
import { Neighborhood } from "@/types/neighborhood";

// Importar datos de amenidades
import greenzones from "@/data/extra/greenzones.json";
import gyms from "@/data/extra/gimnasios.json";
import restaurants from "@/data/extra/barsrestaurants.json";
import shops from "@/data/extra/shops.json";
import culture from "@/data/extra/cultura.json";
import transport from "@/data/extra/publictransport.json";
import education from "@/data/extra/educacion.json";

interface Point {
	coordinate?: number[];
	coordinates?: number[];
	position?: number[];
}

function pointInPolygon(
	point: [number, number],
	polygon: number[][][]
): boolean {
	const [lng, lat] = point;
	let inside = false;

	const ring = polygon[0];

	for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
		const [xi, yi] = ring[i];
		const [xj, yj] = ring[j];

		const intersect =
			yi > lat !== yj > lat &&
			lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;

		if (intersect) inside = !inside;
	}

	return inside;
}

function countPointsInNeighborhood(
	points: Point[],
	neighborhood: Neighborhood
): number {
	let count = 0;

	for (const point of points) {
		const coord = point.coordinate || point.coordinates || point.position;
		if (coord && coord.length >= 2) {
			const [lng, lat] = coord;
			if (pointInPolygon([lng, lat], neighborhood.polygon)) {
				count++;
			}
		}
	}

	return count;
}

const lifestyleDataMap: Record<string, Point[]> = {
	parks: greenzones as Point[],
	gyms: gyms as Point[],
	restaurants: restaurants as Point[],
	shopping: shops as Point[],
	culture: culture as Point[],
	education: education as Point[],
};

interface NeighborhoodScore {
	neighborhood: Neighborhood;
	score: number;
	details: {
		lifestyleScore: number;
		transportScore: number;
		totalAmenities: number;
		amenitiesByType: Record<string, number>;
	};
}

export function scoreNeighborhood(
	neighborhood: Neighborhood,
	preferences: UserPreferences
): NeighborhoodScore {
	let totalScore = 0;
	const amenitiesByType: Record<string, number> = {};
	let totalAmenities = 0;

	// 1. Puntuar según amenidades de lifestyle seleccionadas
	let lifestyleScore = 0;
	if (preferences.lifestyle.length > 0) {
		for (const lifestyleChoice of preferences.lifestyle) {
			const data = lifestyleDataMap[lifestyleChoice];
			if (data) {
				const count = countPointsInNeighborhood(data, neighborhood);
				amenitiesByType[lifestyleChoice] = count;
				totalAmenities += count;

				const normalizedScore = Math.min(100, Math.log(count + 1) * 20);
				lifestyleScore += normalizedScore;
			}
		}

		lifestyleScore = lifestyleScore / preferences.lifestyle.length;
	}

	// 2. Puntuar según prioridad de transporte público
	let transportScore = 0;
	if (
		preferences.priorities.transport > 0 &&
		preferences.priorities.transport !== 5
	) {
		const transportCount = countPointsInNeighborhood(
			transport as Point[],
			neighborhood
		);
		amenitiesByType["transport"] = transportCount;

		transportScore = Math.min(100, Math.log(transportCount + 1) * 25);
	}

	// 3. Puntuar según seguridad
	let securityScore = 0;
	if (
		preferences.priorities.security > 0 &&
		preferences.priorities.security !== 5
	) {
		const safetyLevel = (neighborhood as any).safety?.safetyLevel || 3;
		securityScore = (safetyLevel / 5) * 100;
	}

	// 4. Puntuar según nivel de ruido
	let noiseScore = 0;
	if (preferences.priorities.ruido !== 5) {
		const ruidoLevel = neighborhood.lifestyle.ruido;
		// Convertir nivel de ruido a valor numérico (1-3)
		const ruidoValue =
			ruidoLevel === "Leve" ? 3 : ruidoLevel === "Moderado" ? 2 : 1;

		// Si el usuario prefiere tranquilidad (>5), favorece valores altos (Leve)
		// Si el usuario no le importa el ruido (<5), favorece valores bajos (Intenso)
		const userPreference = preferences.priorities.ruido;

		if (userPreference > 5) {
			// Usuario prefiere tranquilidad: Leve=100, Moderado=60, Intenso=20
			noiseScore = (ruidoValue / 3) * 100;
		} else if (userPreference < 5) {
			// Usuario acepta/prefiere ruido: Intenso=100, Moderado=60, Leve=20
			noiseScore = ((4 - ruidoValue) / 3) * 100;
		}
	}

	// 5. ALGORITMO ESTRICTO: El score final está limitado por el factor más bajo
	const hasLifestyle = preferences.lifestyle.length > 0;
	const hasTransport =
		preferences.priorities.transport > 0 &&
		preferences.priorities.transport !== 5;
	const hasSecurity =
		preferences.priorities.security > 0 &&
		preferences.priorities.security !== 5;
	const hasNoise = preferences.priorities.ruido !== 5;

	// Calcular importancia de cada factor (0-10)
	const lifestyleImportance = hasLifestyle ? 5 : 0; // Peso fijo para lifestyle
	const transportImportance = hasTransport
		? Math.abs(preferences.priorities.transport - 5)
		: 0;
	const securityImportance = hasSecurity
		? Math.abs(preferences.priorities.security - 5)
		: 0;
	const noiseImportance = hasNoise
		? Math.abs(preferences.priorities.ruido - 5)
		: 0;

	const totalImportance =
		lifestyleImportance +
		transportImportance +
		securityImportance +
		noiseImportance;

	if (totalImportance === 0) {
		totalScore = 50;
	} else {
		// Recopilar scores activos con sus importancias
		const activeFactors: { score: number; importance: number }[] = [];

		if (hasLifestyle) {
			activeFactors.push({
				score: lifestyleScore,
				importance: lifestyleImportance,
			});
		}
		if (hasTransport) {
			activeFactors.push({
				score: transportScore,
				importance: transportImportance,
			});
		}
		if (hasSecurity) {
			activeFactors.push({
				score: securityScore,
				importance: securityImportance,
			});
		}
		if (hasNoise) {
			activeFactors.push({
				score: noiseScore,
				importance: noiseImportance,
			});
		}

		// Calcular promedio ponderado
		let weightedSum = 0;
		for (const factor of activeFactors) {
			weightedSum += factor.score * (factor.importance / totalImportance);
		}

		const minScore = Math.min(...activeFactors.map((f) => f.score));

		const minBasedScore = minScore * 0.7 + weightedSum * 0.3;

		totalScore = Math.min(weightedSum, minBasedScore);
	}

	totalScore = Math.max(0, Math.min(100, totalScore));

	return {
		neighborhood,
		score: totalScore,
		details: {
			lifestyleScore,
			transportScore,
			totalAmenities,
			amenitiesByType,
		},
	};
}

export function scoreAllNeighborhoods(
	neighborhoods: Neighborhood[],
	preferences: UserPreferences
): NeighborhoodScore[] {
	const scored = neighborhoods.map((n) => scoreNeighborhood(n, preferences));
	return scored.sort((a, b) => b.score - a.score);
}

// Rojo oscuro (0-30) -> Naranja (30-50) -> Amarillo (50-70) -> Verde claro (70-100)
export function getHeatmapColor(score: number, opacity: number = 0.5): string {
	let r: number, g: number, b: number;

	if (score < 30) {
		// Rojo oscuro a Rojo brillante (0-30)
		const t = score / 30;
		r = 180 + Math.round(75 * t); // 180 -> 255
		g = Math.round(50 * t); // 0 -> 50
		b = 0;
	} else if (score < 50) {
		// Rojo a Naranja (30-50)
		const t = (score - 30) / 20;
		r = 255;
		g = 50 + Math.round(115 * t); // 50 -> 165
		b = 0;
	} else if (score < 70) {
		// Naranja a Amarillo (50-70)
		const t = (score - 50) / 20;
		r = 255;
		g = 165 + Math.round(90 * t); // 165 -> 255
		b = 0;
	} else {
		// Amarillo a Verde claro (70-100)
		const t = (score - 70) / 30;
		r = Math.round(255 * (1 - t)); // 255 -> 0
		g = 255;
		b = Math.round(150 * t); // 0 -> 150
	}

	return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

export function getHeatmapBorderColor(score: number): string {
	return getHeatmapColor(score, 0.8);
}
