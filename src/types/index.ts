export interface UserPreferences {
	housingType: "rent" | "buy";
	budgetMin: number;
	budgetMax: number;

	lifestyle: string[];

	priorities: {
		security: number;
		transport: number;
		vibe: number;
		traffic: number;
		ruido: number;
	};
}

export const INITIAL_PREFERENCES: UserPreferences = {
	housingType: "rent",
	budgetMin: 0,
	budgetMax: 1400,
	lifestyle: [],
	priorities: {
		security: 5,
		transport: 5,
		vibe: 5,
		traffic: 5,
		ruido: 5,
	},
};
