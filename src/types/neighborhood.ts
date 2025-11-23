export interface Neighborhood {
	name: string;
	demographics: {
		density: number;
		population: number;
		medianAge: number;
		medianIncome: number;
	};

	lifestyle: {
		restaurants: number;
		parks: number;
		gyms: number;
		shops: number;
		education: number;
		ruido: "Leve" | "Moderado" | "Intenso";
	};

	mobility: {
		bus_stops: number;
		metro_stops: number;
	};

	safety: {
		safetyLevel: number; // 1-5 range
	};

	housing: {
		averageRentPrice: number;
		averageBuyPrice: number;
	};

	polygon: number[][][];
}
