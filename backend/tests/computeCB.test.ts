import { computeCB_tCO2e } from "../src/core/application/computeCB";

test("positive CB when actual < target", () => {
  const cb = computeCB_tCO2e({ actualGPerMJ: 88, fuelConsumption_t: 5000 });
  expect(cb).toBeGreaterThan(0);
});

test("negative CB when actual > target", () => {
  const cb = computeCB_tCO2e({ actualGPerMJ: 95, fuelConsumption_t: 5000 });
  expect(cb).toBeLessThan(0);
});
