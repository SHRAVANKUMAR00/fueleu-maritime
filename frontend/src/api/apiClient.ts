// frontend/src/api/apiClient.ts
// Lightweight API client with safe mock fallbacks so the UI works without backend.

export type RouteRow = {
  id: number;
  routeId: string;
  vesselType: string;
  fuelType: string;
  year: number;
  ghgIntensity: number;
  fuelConsumption: number;
  distance: number;
  totalEmissions?: number;
  isBaseline?: boolean;
};

// Seed dataset
const SEED_ROUTES: RouteRow[] = [
  { id: 1, routeId: "R001", vesselType: "Container", fuelType: "HFO", year: 2024, ghgIntensity: 91.0, fuelConsumption: 5000, distance: 12000, totalEmissions: 4500, isBaseline: true },
  { id: 2, routeId: "R002", vesselType: "BulkCarrier", fuelType: "LNG", year: 2024, ghgIntensity: 88.0, fuelConsumption: 4800, distance: 11500, totalEmissions: 4200, isBaseline: false },
  { id: 3, routeId: "R003", vesselType: "Tanker", fuelType: "MGO", year: 2024, ghgIntensity: 93.5, fuelConsumption: 5100, distance: 12500, totalEmissions: 4700, isBaseline: false },
  { id: 4, routeId: "R004", vesselType: "RoRo", fuelType: "HFO", year: 2025, ghgIntensity: 89.2, fuelConsumption: 4900, distance: 11800, totalEmissions: 4300, isBaseline: false },
  { id: 5, routeId: "R005", vesselType: "Container", fuelType: "LNG", year: 2025, ghgIntensity: 90.5, fuelConsumption: 4950, distance: 11900, totalEmissions: 4400, isBaseline: false },
];

const API_BASE = "/api";

async function safeFetchJSON(url: string, init?: RequestInit) {
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

// --------------------------------------------------------
// ROUTES
// --------------------------------------------------------

export async function getRoutes(): Promise<RouteRow[]> {
  try {
    const data = await safeFetchJSON(`${API_BASE}/routes`);
    if (Array.isArray(data) && data.length) return data;
    return SEED_ROUTES;
  } catch {
    return SEED_ROUTES;
  }
}

export async function setBaseline(id: number): Promise<{ ok: boolean }> {
  try {
    return await safeFetchJSON(`${API_BASE}/routes/${id}/baseline`, { method: "POST" });
  } catch {
    return { ok: true };
  }
}

// --------------------------------------------------------
// COMPARISON
// --------------------------------------------------------

export async function getComparison(): Promise<any> {
  try {
    return await safeFetchJSON(`${API_BASE}/routes/comparison`);
  } catch {
    const baseline = SEED_ROUTES.find(r => r.isBaseline) ?? SEED_ROUTES[0];
    const rows = SEED_ROUTES.filter(r => r.routeId !== baseline.routeId).map(o => ({
      routeId: o.routeId,
      baselineIntensity: baseline.ghgIntensity,
      comparisonIntensity: o.ghgIntensity,
      percentDiff: Math.round((((o.ghgIntensity / baseline.ghgIntensity) - 1) * 100) * 10000) / 10000,
      compliant: o.ghgIntensity <= 89.3368,
    }));
    return { baseline, rows, target: 89.3368 };
  }
}

// --------------------------------------------------------
// COMPLIANCE BALANCE
// --------------------------------------------------------

export async function getCB(shipId?: number, year?: number): Promise<any> {
  try {
    return await safeFetchJSON(
      `${API_BASE}/compliance/cb${
        shipId || year
          ? `?${new URLSearchParams({
              shipId: String(shipId || ""),
              year: String(year || "")
            })}`
          : ""
      }`
    );
  } catch {
    return [{ shipId: shipId ?? 1, routeId: "R001", cb_t: 12.34 }];
  }
}

// --------------------------------------------------------
// BANKING
// --------------------------------------------------------

export async function bankSurplus(shipId: number, year: number, amount: number) {
  try {
    return await safeFetchJSON(`${API_BASE}/banking/bank`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ shipId, year, amount }),
    });
  } catch {
    return { ok: false };
  }
}

export async function applyBanked(shipId: number, year: number, amount: number) {
  try {
    return await safeFetchJSON(`${API_BASE}/banking/apply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ shipId, year, amount }),
    });
  } catch {
    return { ok: false };
  }
}

// --------------------------------------------------------
// POOLING (FINAL & CORRECT)
// --------------------------------------------------------

export async function createPool(year: number, shipIds: number[]) {
  try {
    return await safeFetchJSON(`${API_BASE}/pooling/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ year, shipIds }),
    });
  } catch {
    return {
      poolId: 999,
      year,
      shipIds,
      totalCB: 0,
    };
  }
}

export async function getPools(year: number) {
  try {
    return await safeFetchJSON(`${API_BASE}/pooling/list?year=${year}`);
  } catch {
    return [];
  }
}

export async function deletePool(poolId: number) {
  try {
    return await safeFetchJSON(`${API_BASE}/pooling/delete/${poolId}`, {
      method: "DELETE",
    });
  } catch {
    return { ok: false };
  }
}
