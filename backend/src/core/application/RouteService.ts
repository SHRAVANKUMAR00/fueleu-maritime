import { RouteRepository } from "../ports/RouteRepository";

export class RouteService {
  constructor(private repo: RouteRepository) {}

  async getRoutes() {
    return this.repo.getAll();
  }

  async setBaseline(id: number) {
    await this.repo.setBaseline(id);
  }

  // ⭐ STEP 1 — Add this method
  async getComparison() {
    const routes = await this.repo.getAll();
    const baseline = await this.repo.getBaseline();

    if (!baseline) throw new Error("No baseline set");

    const target = 89.3368; // FuelEU target

    const rows = routes
      .filter((r) => r.id !== baseline.id)
      .map((r) => {
        const percentDiff = ((r.ghgIntensity / baseline.ghgIntensity) - 1) * 100;

        return {
          routeId: r.routeId,
          baselineIntensity: baseline.ghgIntensity,
          comparisonIntensity: r.ghgIntensity,
          percentDiff: Math.round(percentDiff * 10000) / 10000,
          compliant: r.ghgIntensity <= target,
        };
      });

    return { baseline, rows, target };
  }
}
