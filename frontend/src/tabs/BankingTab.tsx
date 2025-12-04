import { useEffect, useState } from "react";
import { getCB, bankSurplus, applyBanked } from "../api/apiClient";

export default function BankingTab() {
  const [year, setYear] = useState(2024);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState(0);

  useEffect(() => {
    load();
  }, [year]);

  async function load() {
    setLoading(true);
    const res = await getCB(1, year); // shipId = 1 for demo
    setData(res[0]); // mock returns array
    setLoading(false);
  }

  async function onBank() {
    await bankSurplus(1, year, amount);
    alert("Banked successfully (mock).");
  }

  async function onApply() {
    await applyBanked(1, year, amount);
    alert("Applied successfully (mock).");
  }

  if (loading) return <div className="p-6 bg-white rounded shadow">Loading…</div>;

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Banking</h2>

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

      <p className="mb-4">Current Compliance Balance (CB): <strong>{data.cb_t}</strong> t CO₂e</p>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Amount</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="border rounded px-2 py-1"
        />
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBank}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Bank Surplus
        </button>

        <button
          onClick={onApply}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Apply Banked
        </button>
      </div>
    </div>
  );
}
