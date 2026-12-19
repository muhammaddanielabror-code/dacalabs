// Fixed catalog rate chosen by DACA Labs; this is not a live FX quote.
// The agreed IDR price is the basis; round toward the next whole USD.
const IDR_PER_USD = 18_000;
export const usd = (idr:number) => 'US$'+Math.ceil(idr/IDR_PER_USD).toLocaleString('en-US');
export const usdRange = (min:number,max:number) => usd(min)+'–'+usd(max);
