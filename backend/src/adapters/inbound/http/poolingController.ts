import { Router } from "express";
import { PoolingRepoMock } from "../../outbound/postgres/PoolingRepoMock";
import { PoolingService } from "../../../core/application/PoolingService";

const router = Router();
const repo = new PoolingRepoMock();
const service = new PoolingService(repo);

/**
 * POST /pooling/create
 */
router.post("/create", (req, res) => {
  const { year, shipIds } = req.body;

  if (!year || !shipIds || !Array.isArray(shipIds)) {
    return res.status(400).json({ error: "year and shipIds[] required" });
  }

  const result = service.createPool(year, shipIds);
  res.json(result);
});

/**
 * GET /pooling/list?year=2024
 */
router.get("/list", (req, res) => {
  const year = Number(req.query.year);
  const pools = service.listPools(year);
  res.json(pools);
});

/**
 * DELETE /pooling/delete/:poolId
 */
router.delete("/delete/:poolId", (req, res) => {
  const poolId = Number(req.params.poolId);

  const ok = service.deletePool(poolId);
  if (!ok) return res.status(404).json({ error: "Pool not found" });

  res.json({ ok: true });
});

export default router;
