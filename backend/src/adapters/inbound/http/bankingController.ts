import { Router } from "express";
import { BankingRepoMock } from "../../outbound/postgres/BankingRepoMock";

const router = Router();
const bankingRepo = new BankingRepoMock();

/**
 * GET /banking/records?shipId=1&year=2024
 */
router.get("/records", (req, res) => {
  const shipId = Number(req.query.shipId);
  const year = Number(req.query.year);

  const records = bankingRepo.getRecords(shipId, year);
  res.json(records);
});

/**
 * POST /banking/bank
 * { shipId, year, amount }
 */
router.post("/bank", (req, res) => {
  const { shipId, year, amount } = req.body;

  if (!shipId || !year || amount == null) {
    return res.status(400).json({ error: "Missing fields" });
  }

  if (amount <= 0) {
    return res.status(400).json({ error: "Amount must be positive" });
  }

  bankingRepo.bank(shipId, year, amount);
  res.json({ ok: true });
});

/**
 * POST /banking/apply
 * { shipId, year, amount }
 */
router.post("/apply", (req, res) => {
  const { shipId, year, amount } = req.body;

  if (!shipId || !year || amount == null) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const success = bankingRepo.apply(shipId, year, amount);

  if (!success) {
    return res.status(400).json({ error: "Not enough banked balance" });
  }

  res.json({ ok: true });
});

export default router;
