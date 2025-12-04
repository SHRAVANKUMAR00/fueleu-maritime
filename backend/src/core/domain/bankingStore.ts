export interface BankingRecord {
  shipId: number;
  year: number;
  type: "bank" | "apply";
  amount: number;
}

export const bankingStore: BankingRecord[] = [];
