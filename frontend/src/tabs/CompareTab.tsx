import { useEffect, useState } from "react";
import { getComparison } from "../api/apiClient";

export default function CompareTab() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    const result = await getComparison();
    setData(result);
    setLoading(false);
  }

  if (loading) {
    return <div className="p-6 bg-white rounded shadow">Loading...</div>;
  }

  if (!data) {
    return <div className="p-6 bg-white rounded shadow">No comparison data.</div>;
  }

  const { baseline, rows, target } = data;

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-4">Compare With Baseline</h2>

      <p className="mb-4 text-gray-600">
        Target GHG Intensity: <strong>{target} gCO₂e/MJ</strong>
      </p>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">Route</th>
            <th className="p-2">Baseline</th>
            <th className="p-2">Comparison</th>
            <th className="p-2">% Diff</th>
            <th className="p-2">Compliant</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r: any) => (
            <tr key={r.routeId} className="border-b">
              <td className="p-2">{r.routeId}</td>
              <td className="p-2">{r.baselineIntensity}</td>
              <td className="p-2">{r.comparisonIntensity}</td>
              <td className="p-2">{r.percentDiff}%</td>

              <td className="p-2">
                {r.compliant ? (
                  <span className="text-green-600 font-semibold">Yes</span>
                ) : (
                  <span className="text-red-600 font-semibold">No</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
