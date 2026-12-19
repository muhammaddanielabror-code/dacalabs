import{ui,p,services,type Lang,type Pair}from'./content';
export function whatsappUrl(lang:Lang,values:string[]){const t=(v:Pair)=>v[lang==='en'?0:1];const labels=t(ui.fields).split('|');const message=t(p('Hello DACA Labs,\n\nI would like to discuss a project.','Halo DACA Labs,\n\nSaya ingin berkonsultasi mengenai proyek.'))+'\n\n'+values.map((v,i)=>labels[i]+': '+v).join('\n')+'\n\n'+t(p('Please contact me to discuss the next steps.','Mohon hubungi saya untuk diskusi lebih lanjut.'));return 'https://wa.me/6285143405661?text='+encodeURIComponent(message)}

export function consultationUrl(lang:Lang,service?:string,reference?:string){
  const t=(v:Pair)=>v[lang==='en'?0:1];
  const intro=t(p('Hello DACA Labs, I’d like to discuss what my business needs.','Halo DACA Labs, saya ingin konsultasi soal kebutuhan bisnis saya.'));
  const detail=service?t(p(' I’m interested in '+service+'.',' Saya tertarik dengan '+service+'.')):reference?t(p(' My reference is '+reference+'.',' Referensi saya adalah '+reference+'.')):'';
  return 'https://wa.me/6285143405661?text='+encodeURIComponent(intro+detail);
}
