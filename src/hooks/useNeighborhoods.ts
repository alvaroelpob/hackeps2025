"use client";

import { useState, useEffect } from "react";
import { Neighborhood } from "@/types/neighborhood";

interface UseNeighborhoodsResult {
	data: Neighborhood[] | null;
	loading: boolean;
	error: string | null;
}

export function useNeighborhoods(): UseNeighborhoodsResult {
	const [data, setData] = useState<Neighborhood[] | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const fetchNeighborhoods = async () => {
			try {
				setLoading(true);

				const laData = await import("@/data/LA.json");
				const neighborhoods: Neighborhood[] =
					laData.default as Neighborhood[];

				setData(neighborhoods);
				setError(null);
			} catch (err) {
				console.error("Error cargando barrios:", err);
				setError(
					err instanceof Error ? err.message : "Error desconocido"
				);
				setData(null);
			} finally {
				setLoading(false);
			}
		};

		fetchNeighborhoods();
	}, []);

	return { data, loading, error };
}
