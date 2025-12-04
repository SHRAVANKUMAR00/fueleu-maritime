export const TARGET_INTENSITY_2025 = 89.3368; // gCO₂e/MJ
export const MJ_PER_TONNE = 41000;            // MJ per tonne of fuel
export const G_TO_T = 1_000_000;              // grams → tonnes

/**
 * Computes the Compliance Balance in tonnes CO₂e (t CO₂e)
 * according to the FuelEU formula:
 *
 * CB = (Target - Actual) × Energy
 * Energy = fuelConsumption × 41,000 MJ/t
 */
export function computeCB_tCO2e({
  actualGPerMJ,
  fuelConsumption_t,
  targetGPerMJ = TARGET_INTENSITY_2025
}: {
  actualGPerMJ: number;
  fuelConsumption_t: number;
  targetGPerMJ?: number;
}) {
  // 1) Energy in scope
  const energyMJ = fuelConsumption_t * MJ_PER_TONNE;

  // 2) Delta between actual and target
  const delta = targetGPerMJ - actualGPerMJ;

  // 3) CB in grams
  const cb_g = delta * energyMJ;

  // 4) Convert g → tonnes
  const cb_t = cb_g / G_TO_T;

  return {
    energyMJ,
    cb_t: Math.round(cb_t * 10000) / 10000
  };
}
