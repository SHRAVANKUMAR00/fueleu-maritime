import { useEffect, useState } from "react";
import type { RouteRow } from "../api/apiClient";
import { getRoutes, setBaseline } from "../api/apiClient";

export default function RoutesTab() {
  const [routes, setRoutes] = useState<RouteRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    const rows = await getRoutes();
    setRoutes(rows);
    setLoading(false);
  }

  async function handleBaseline(id: number) {
    await setBaseline(id);
    await load();
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-3xl font-semibold mb-6 text-gray-800">Routes</h2>

      {loading ? (
        <div className="py-10 text-center text-gray-600 text-lg">
          Loading routes...
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse bg-white rounded-lg shadow-sm">
            <thead>
              <tr className="bg-gray-200 text-gray-700 uppercase text-sm">
                <th className="p-3">Route ID</th>
                <th className="p-3">Vessel</th>
                <th className="p-3">Fuel</th>
                <th className="p-3">Year</th>
                <th className="p-3 text-right">GHG</th>
                <th className="p-3 text-right">Fuel (t)</th>
                <th className="p-3 text-right">Distance (km)</th>
                <th className="p-3 text-right">Emissions (t)</th>
                <th className="p-3 text-center">Baseline</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {routes.map((r) => (
                <tr
                  key={r.id}
                  className={`border-b transition hover:bg-gray-50 ${
                    r.isBaseline ? "bg-green-50" : ""
                  }`}
                >
                  <td className="p-3 font-medium">{r.routeId}</td>
                  <td className="p-3">{r.vesselType}</td>
                  <td className="p-3">{r.fuelType}</td>
                  <td className="p-3">{r.year}</td>
                  <td className="p-3 text-right">{r.ghgIntensity}</td>
                  <td className="p-3 text-right">{r.fuelConsumption}</td>
                  <td className="p-3 text-right">{r.distance}</td>
                  <td className="p-3 text-right">{r.totalEmissions}</td>

                  <td className="p-3 text-center">
                    {r.isBaseline ? (
                      <span className="px-2 py-1 text-green-700 bg-green-200 rounded-full text-sm font-semibold">
                        Baseline
                      </span>
                    ) : (
                      <span className="text-gray-500">No</span>
                    )}
                  </td>

                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleBaseline(r.id)}
                      disabled={r.isBaseline}
                      className={`px-3 py-1 rounded text-white transition font-medium
                        ${
                          r.isBaseline
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-blue-600 hover:bg-blue-700"
                        }
                      `}
                    >
                      {r.isBaseline ? "Selected" : "Set Baseline"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
