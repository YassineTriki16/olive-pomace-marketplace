// Pricing calculation logic
export interface PricingInput {
  moisturePercent: number
  quantityTons: number
  basePricePerTon: number
}

export interface PricingOutput {
  moistureFactor: number
  quantityDiscount: number
  finalPricePerTon: number
  totalValue: number
}

const MOISTURE_FACTOR_K = 0.6

export function calculatePricing(input: PricingInput): PricingOutput {
  const { moisturePercent, quantityTons, basePricePerTon } = input

  // Moisture factor: fm = 1 - k*m where k=0.6
  const moistureFactor = 1 - MOISTURE_FACTOR_K * (moisturePercent / 100)

  // Quantity tier discounts
  let quantityDiscount = 0
  if (quantityTons >= 50) {
    quantityDiscount = 0.12
  } else if (quantityTons >= 20) {
    quantityDiscount = 0.07
  } else if (quantityTons >= 5) {
    quantityDiscount = 0.03
  }

  // Final price calculation
  const priceAfterMoisture = basePricePerTon * moistureFactor
  const finalPricePerTon = priceAfterMoisture * (1 - quantityDiscount)
  const totalValue = finalPricePerTon * quantityTons

  return {
    moistureFactor: Math.round(moistureFactor * 10000) / 10000,
    quantityDiscount: quantityDiscount * 100,
    finalPricePerTon: Math.round(finalPricePerTon * 100) / 100,
    totalValue: Math.round(totalValue * 100) / 100,
  }
}
