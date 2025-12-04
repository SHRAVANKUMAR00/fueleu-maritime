import { Router } from "express";
import { computeCB_tCO2e, TARGET_INTENSITY_2025 } from "../../../core/application/ComputeCB";
import { ComplianceResult } from "../../../core/domain/Compliance";
import { RouteRepoMock } from "../../outbound/postgres/RouteRepoMock";

const router = Router();
const repo = new RouteRepoMock();

/**
 * GET /compliance/cb?shipId=1&year=2024
 * Computes the compliance balance for a ship in a given year.
 */
router.get("/cb", async (req, res) => {
  try {
    const shipId = Number(req.query.shipId || 1);
    const year = Number(req.query.year || 2024);

    const routes = await repo.getAll();
    const route = routes.find(r => r.year === year);

    if (!route) {
      return res.status(404).json({ error: "No route found for given year" });
    }

    const { energyMJ, cb_t } = computeCB_tCO2e({
      actualGPerMJ: route.ghgIntensity,
      fuelConsumption_t: route.fuelConsumption,
      targetGPerMJ: TARGET_INTENSITY_2025
    });

    const result: ComplianceResult = {
      shipId,
      routeId: route.routeId,
      year,
      energyMJ,
      targetIntensity: TARGET_INTENSITY_2025,
      actualIntensity: route.ghgIntensity,
      cb_t
    };

    res.json([result]);

  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
