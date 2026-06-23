const USD_TO_AED = 3.6725

export function formatPriceInAED(usdPrice) {
  return new Intl.NumberFormat('en-AE', {
    style: 'currency',
    currency: 'AED',
    minimumFractionDigits: 2,
  }).format(usdPrice * USD_TO_AED)
}
