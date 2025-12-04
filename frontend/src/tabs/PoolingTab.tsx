import { useEffect, useState } from "react";
import { createPool, getPools, deletePool, getRoutes } from "../api/apiClient";

// ⭐ Recharts imports
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts";

export default function PoolingTab() {
  const [year, setYear] = useState(2024);
  const [routes, setRoutes] = useState<any[]>([]);
  const [shipIds, setShipIds] = useState<number[]>([]);
  const [pools, setPools] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, [year]);

  async function load() {
    setLoading(true);

    // Load ships for selected year
    const allRoutes = await getRoutes();
    const filtered = allRoutes.filter((r) => r.year === year);
    setRoutes(filtered);

    // Load pools for selected year
    const poolList = await getPools(year);
    setPools(poolList);

    setLoading(false);
  }

  function toggleShip(id: number) {
    setShipIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  async function onCreatePool() {
    if (shipIds.length === 0) {
      alert("Select at least one ship.");
      return;
    }

    await createPool(year, shipIds);
    alert("Pool created successfully!");

    setShipIds([]);
    await load();
  }

  async function onDelete(poolId: number) {
    await deletePool(poolId);
    alert("Pool deleted!");
    await load();
  }

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Pooling</h2>

      {/* Year Selector */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Year</label>
        <select
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          className="border rounded px-2 py-1"
        >
          <option>2024</option>
          <option>2025</option>
          <option>2026</option>
        </select>
      </div>

      {/* Ship Selector */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Select Ships</label>

        {routes.length === 0 ? (
          <p className="text-gray-500">No ships available for this year.</p>
        ) : (
          <div className="flex gap-3 flex-wrap">
            {routes.map((r) => (
              <button
                key={r.id}
                onClick={() => toggleShip(r.id)}
                className={`px-3 py-1 rounded ${
                  shipIds.includes(r.id)
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {r.routeId} ({r.vesselType})
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Create Pool */}
      <button
        onClick={onCreatePool}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Create Pool
      </button>

      {/* Existing Pools */}
      <h3 className="text-xl font-semibold mt-6 mb-2">Existing Pools</h3>

      {loading ? (
        <div>Loading...</div>
      ) : pools.length === 0 ? (
        <div className="text-gray-500">No pools yet.</div>
      ) : (
        <table className="min-w-full mt-2 border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2">Pool ID</th>
              <th className="p-2">Ships</th>
              <th className="p-2">Total CB</th>
              <th className="p-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {pools.map((p) => (
              <tr key={p.poolId} className="border-b">
                <td className="p-2">{p.poolId}</td>
                <td className="p-2">{p.shipIds.join(", ")}</td>
                <td className="p-2">{p.totalCB.toFixed(4)}</td>
                <td className="p-2 text-center">
                  <button
                    onClick={() => onDelete(p.poolId)}
                    className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* ----------------------------- */}
      {/* ⭐ PIE CHART SECTION */}
      {/* ----------------------------- */}

      {pools.length > 0 && (
        <div className="mt-10 p-4 bg-white rounded shadow">
          <h3 className="text-xl font-semibold mb-4">Pool Distribution (Pie Chart)</h3>

          <div className="flex gap-8 flex-wrap">
            {pools.map((p) => (
              <div key={p.poolId} className="border p-4 rounded shadow">
                <h4 className="font-semibold mb-3">Pool {p.poolId}</h4>

                <PieChart width={260} height={260}>
                  <Pie
                    data={p.shipIds.map((id) => ({
                      name: `Ship ${id}`,
                      value: 1, // Equal distribution (backend does not send per-ship CB)
                    }))}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                    dataKey="value"
                  >
                    {["#4F46E5", "#22C55E", "#EAB308", "#EF4444", "#06B6D4"].map(
                      (color, index) => (
                        <Cell key={index} fill={color} />
                      )
                    )}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
