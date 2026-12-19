import React from 'react';

const scenes = {
  deployment: <><rect x="64" y="25" width="126" height="65" rx="5"/><path d="M64 40h126m-114-7h1m7 0h1m7 0h1M79 52h35m-35 11h31m-31 11h24"/><rect x="130" y="49" width="43" height="27" rx="3"/><rect x="169" y="55" width="28" height="48" rx="4" fill="var(--art-base)"/><path d="M176 67h14m-14 7h12m-14 16h12"/></>,
  ai: <><rect x="64" y="25" width="92" height="42" rx="7"/><path d="m79 67-8 9v-9m8-25h62m-62 11h51"/><rect x="121" y="57" width="76" height="38" rx="7" fill="var(--art-base)"/><path d="m183 95 7 8v-8m-56-24h48m-48 11h38"/><circle cx="176" cy="31" r="3"/><path d="m185 35 4 4m-3-15 5-3"/></>,
  social: <><rect x="70" y="29" width="78" height="65" rx="5"/><path d="m79 74 19-17 11 9 12-13 17 21m-59 7h57"/><circle cx="99" cy="47" r="4"/><g transform="rotate(9 156 64)"><rect x="125" y="26" width="63" height="73" rx="5" fill="var(--art-base)"/><path d="M135 38h43m-43 45h32m-32 7h24m-9-41 14 9-14 10Z"/></g></>,
  ads: <><path d="M65 89h126m-115-3V65h19v21m11 0V52h19v34m11 0V43h19v43m11 0V30h19v56"/><path d="m71 57 28-13 25 3 32-23 28-8m-12 0h12v12"/><circle cx="99" cy="44" r="3" fill="var(--art-base)"/><circle cx="124" cy="47" r="3" fill="var(--art-base)"/></>,
  security: <><path d="M130 19c16 11 30 13 42 14v22c0 20-15 36-42 49-27-13-42-29-42-49V33c12-1 26-3 42-14Z"/><rect x="115" y="58" width="30" height="22" rx="3"/><path d="M121 58v-6a9 9 0 0 1 18 0v6m-9 8v6M70 41h10m-13 18h13m-10 18h10m100-36h10m-10 18h13m-13 18h10"/></>,
};

export function PriceArtwork({group,index,storeLogo}:{group:string;index:number;storeLogo?:'apple-app-store'|'google-play'}) {
  return <div className={'pricing-art pricing-art-'+group} aria-hidden="true">
    {storeLogo?<img src={'/assets/'+storeLogo+'.jpg'} width="736" height="736" alt="" loading="lazy" style={{width:'clamp(48px, 10vw, 76px)',height:'auto',aspectRatio:'1',objectFit:'contain',borderRadius:'20%'}}/>:
    <svg viewBox="0 0 260 116" fill="none" stroke="currentColor" strokeWidth="1.6" vectorEffect="non-scaling-stroke" focusable="false">{scenes[group as keyof typeof scenes]}</svg>}
    <span className="pricing-art-number mono">{String(index).padStart(2,'0')}</span>
    <span className="pricing-art-brand mono">DACA / LABS</span>
  </div>;
}
