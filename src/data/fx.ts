// Rough exchange rates, only for showing international visitors an approximate price in their currency.
// Prices are charged in Indian rupees. Update these now and then (search "1 USD to INR" etc.).
export const FX_UPDATED = 'December 2026';
export const INR_PER = { USD: 90, EUR: 104, GBP: 119, AUD: 59, CAD: 64 };

export function approx(inr: number, cur: keyof typeof INR_PER): string {
  const v = inr / INR_PER[cur];
  const rounded = v >= 1000 ? Math.round(v / 100) * 100 : Math.round(v / 10) * 10;
  const sym = { USD: 'US$', EUR: '€', GBP: '£', AUD: 'A$', CAD: 'C$' }[cur];
  return sym + rounded.toLocaleString('en-US');
}
