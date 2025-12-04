// frontend/src/App.tsx
import { useState } from "react";
import RoutesTab from "./tabs/RoutesTab";
import CompareTab from "./tabs/CompareTab";
import BankingTab from "./tabs/BankingTab";
import PoolingTab from "./tabs/PoolingTab";

export default function App() {
  const [tab, setTab] = useState<
    "routes" | "compare" | "banking" | "pooling"
  >("routes");

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      {/* NAVBAR */}
      <header className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">
            FuelEU Compliance Dashboard
          </h1>

          <nav className="flex gap-3">
            {[
              ["routes", "Routes"],
              ["compare", "Compare"],
              ["banking", "Banking"],
              ["pooling", "Pooling"],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setTab(key as any)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition
                  ${
                    tab === key
                      ? "bg-blue-600 text-white shadow"
                      : "bg-gray-200 hover:bg-gray-300"
                  }
                `}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* CONTENT */}
      <main className="max-w-6xl mx-auto px-6 py-6">
        {tab === "routes" && <RoutesTab />}
        {tab === "compare" && <CompareTab />}
        {tab === "banking" && <BankingTab />}
        {tab === "pooling" && <PoolingTab />}
      </main>
    </div>
  );
}
