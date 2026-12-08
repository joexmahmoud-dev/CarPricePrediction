export const money = (value) =>
  new Intl.NumberFormat('en-EG', { style: 'currency', currency: 'EGP', maximumFractionDigits: 0 }).format(Number(value || 0))

export const number = (value) => new Intl.NumberFormat('en-US').format(Number(value || 0))

export const featureLabel = (key) => ({
  year: 'Model year',
  mileage: 'Mileage',
  company: 'Manufacturer',
  model: 'Model',
  location: 'Location',
  color: 'Color',
  Automatic: 'Automatic transmission',
  'Air Conditioner': 'Air conditioner',
  'Remote Control': 'Remote control',
  'Power Steering': 'Power steering',
  Unknown: 'Unknown feature',
}[key] || key)
