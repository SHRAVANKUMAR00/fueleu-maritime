// backend/src/core/application/PoolingService.ts

import { PoolingRepoMock } from "../../adapters/outbound/postgres/PoolingRepoMock";
import { BankingRepoMock } from "../../adapters/outbound/postgres/BankingRepoMock";

export class PoolingService {
  private bankingRepo: BankingRepoMock;

  constructor(private repo: PoolingRepoMock) {
    this.bankingRepo = new BankingRepoMock();
  }

  /**
   * Create a pool for a given year using shipIds.
   * Total CB is calculated from banking records:
   *   net CB per ship = sum(bank amounts) - sum(applied amounts)
   */
  createPool(year: number, shipIds: number[]) {
    let totalCB = 0;

    for (const shipId of shipIds) {
      const records = this.bankingRepo.getRecords(shipId, year);

      const cbForShip = records.reduce((sum, rec: any) => {
        // bankingStore records use { type: "bank" | "apply", amount }
        if (rec.type === "bank") return sum + rec.amount;
        if (rec.type === "apply") return sum - rec.amount;
        // fallback if record shape differs (older mocks)
        if (typeof rec.amount === "number") return sum + rec.amount;
        return sum;
      }, 0);

      totalCB += cbForShip;
    }

    return this.repo.createPool(year, shipIds, totalCB);
  }

  /**
   * List pools for a year
   */
  listPools(year: number) {
    return this.repo.getPools(year);
  }

  /**
   * Delete pool if repo supports deletePool (backwards compatible).
   */
  deletePool(poolId: number): boolean {
    // If repo implements deletePool, call it. Otherwise return false.
    const anyRepo: any = this.repo;
    if (typeof anyRepo.deletePool === "function") {
      return anyRepo.deletePool(poolId);
    }
    return false;
  }
}
