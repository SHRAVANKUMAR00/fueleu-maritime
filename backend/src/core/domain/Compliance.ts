export interface ComplianceResult {
  shipId: number;
  routeId: string;
  year: number;

  // Energy calculation details
  energyMJ: number;
  targetIntensity: number;
  actualIntensity: number;

  // Final Compliance Balance (t CO₂e)
  cb_t: number;
}
