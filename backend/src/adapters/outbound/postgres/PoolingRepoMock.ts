import { poolingStore, PoolRecord } from "../../../core/domain/poolingStore";

let nextPoolId = 1;

export class PoolingRepoMock {

  createPool(year: number, shipIds: number[], totalCB: number): PoolRecord {
    const record: PoolRecord = {
      poolId: nextPoolId++,
      year,
      shipIds,
      totalCB
    };

    poolingStore.push(record);
    return record;
  }

  getPools(year: number): PoolRecord[] {
    return poolingStore.filter(p => p.year === year);
  }

  deletePool(poolId: number): boolean {
    const index = poolingStore.findIndex(p => p.poolId === poolId);
    if (index === -1) return false;

    poolingStore.splice(index, 1);
    return true;
  }
}
