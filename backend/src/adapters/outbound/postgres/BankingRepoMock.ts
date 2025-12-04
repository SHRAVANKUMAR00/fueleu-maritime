import { bankingStore, BankingRecord } from "../../../core/domain/bankingStore";

export class BankingRepoMock {
  getRecords(shipId: number, year: number): BankingRecord[] {
    return bankingStore.filter(
      r => r.shipId === shipId && r.year === year
    );
  }

  bank(shipId: number, year: number, amount: number) {
    bankingStore.push({
      shipId,
      year,
      amount,
      type: "bank"
    });
  }

  apply(shipId: number, year: number, amount: number): boolean {
    const banked = bankingStore
      .filter(r => r.shipId === shipId && r.year === year && r.type === "bank")
      .reduce((a, b) => a + b.amount, 0);

    const applied = bankingStore
      .filter(r => r.shipId === shipId && r.year === year && r.type === "apply")
      .reduce((a, b) => a + b.amount, 0);

    if (amount > banked - applied) return false;

    bankingStore.push({
      shipId,
      year,
      amount,
      type: "apply"
    });

    return true;
  }
}
