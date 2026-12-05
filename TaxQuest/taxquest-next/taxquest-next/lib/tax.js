// Salaried slabs FY2026-27 (Finance Act 2026): [from, base tax, rate on the excess]
export const SLABS=[[0,0,0],[600000,0,.01],[1200000,6000,.11],[2200000,116000,.2],[3200000,316000,.25],[4100000,541000,.29],[5600000,976000,.32],[7000000,1424000,.35]];
export function calcTax(annual){let s=SLABS[0];for(const x of SLABS)if(annual>x[0])s=x;return s[1]+(annual-s[0])*s[2]}
export const rs=n=>"Rs "+Math.round(n).toLocaleString("en-PK");
