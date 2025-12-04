import { Router } from "express";
import { RouteService } from "../../../core/application/RouteService";
import { RouteRepoMock } from "../../outbound/postgres/RouteRepoMock";

const router = Router();

// DI (dependency injection)
const repo = new RouteRepoMock();
const service = new RouteService(repo);

// GET /routes
router.get("/", async (_req, res) => {
  const data = await service.getRoutes();
  res.json(data);
});

// POST /routes/:id/baseline
router.post("/:id/baseline", async (req, res) => {
  const id = Number(req.params.id);
  await service.setBaseline(id);
  res.json({ ok: true });
});

// ⭐ NEW: GET /routes/comparison
router.get("/comparison", async (_req, res) => {
  try {
    const data = await service.getComparison();
    res.json(data);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
