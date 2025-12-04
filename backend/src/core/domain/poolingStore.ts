export interface PoolRecord {
  poolId: number;
  year: number;
  shipIds: number[];
  totalCB: number;  // Sum of ships' CB values
}

export const poolingStore: PoolRecord[] = [];
