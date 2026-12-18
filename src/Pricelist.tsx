import {useState} from 'react';
import {p,type Lang,type Pair} from './content';
import './Pricelist.css';

type Offer = {name:Pair; detail:Pair; price:Pair};
const offer=(name:Pair,detail:Pair,en:string,id=en):Offer=>({name,detail,price:p(en,id)});
const custom=p('Request a quote','Minta penawaran');
const groups = [
  {id:'deployment', title:p('Deployment','Deployment'), intro:p('Websites, POS systems, mobile apps and store releases.','Pembuatan website, POS kasir, aplikasi, dan rilis ke toko aplikasi.'), offers:[
    offer(p('Business landing page','Landing Page Bisnis'),p('One responsive page with a WhatsApp or inquiry CTA.','Satu halaman responsif dengan tombol WhatsApp atau formulir.'),'Rp3.5 million','Rp3,5 juta'),
    offer(p('Company website','Website Perusahaan'),p('Up to five custom pages for your company, services and work.','Hingga lima halaman kustom untuk profil, layanan, dan portofolio.'),'From Rp7.5 million','Mulai Rp7,5 juta'),
    offer(p('Cinematic 3D website','Website Sinematik 3D'),p('Scroll-driven animation with a lightweight mobile version. More complex projects can reach Rp50 million, depending on the pages, scenes and 3D assets.','Animasi 3D mengikuti gulir, dengan versi ringan untuk HP. Proyek yang lebih kompleks bisa mencapai Rp50 juta, tergantung halaman, adegan, dan aset 3D.'),'From Rp9 million','Mulai Rp9 juta'),
    offer(p('Website deployment','Deploy Website'),p('Publish an existing, ready-to-build website on one domain.','Tayangkan website yang kodenya sudah siap di satu domain.'),'From Rp1.25 million','Mulai Rp1,25 juta'),
    offer(p('POS setup','Setup POS Kasir'),p('Configure a ready-made POS for one outlet. License and hardware are separate.','Konfigurasi aplikasi POS siap pakai untuk satu outlet. Lisensi dan perangkat terpisah.'),'From Rp2.5 million / outlet','Mulai Rp2,5 juta / outlet'),
    {name:p('Custom POS development','Pembuatan POS Kasir Kustom'),detail:p('A cashier system tailored to outlets, inventory, reporting and integrations.','Sistem kasir sesuai kebutuhan outlet, stok, laporan, dan integrasi.'),price:custom},
    {name:p('Mobile app development','Pembuatan Aplikasi Mobile'),detail:p('Android or iOS development based on the features and integrations you need.','Pembuatan aplikasi Android atau iOS sesuai fitur dan integrasi yang dibutuhkan.'),price:custom},
    offer(p('Google Play release','Rilis Google Play Store'),p('Submission assistance for one ready-to-submit Android app.','Jasa pengajuan satu aplikasi Android yang sudah siap rilis.'),'Rp4 million / app','Rp4 juta / aplikasi'),
    offer(p('App Store release','Rilis Apple App Store'),p('Submission assistance for one ready-to-submit iOS app.','Jasa pengajuan satu aplikasi iOS yang sudah siap rilis.'),'Rp6 million / app','Rp6 juta / aplikasi'),
  ],note:p('Store release fees cover DACA Labs’ submission service, not app development or developer account fees. Final approval and timing are set by Google or Apple.','Harga rilis adalah jasa pengajuan oleh DACA Labs, bukan biaya pembuatan aplikasi atau akun developer. Keputusan dan waktu persetujuan ditentukan Google atau Apple.')},
  {id:'ai',title:p('Chatbot & AI Agency','Chatbot & AI Agency'),intro:p('Answer recurring questions and automate routine work.','Jawab pertanyaan pelanggan dan otomatisasi pekerjaan berulang.'),offers:[
    offer(p('WhatsApp chatbot pilot','Pilot Chatbot WhatsApp'),p('One number and one workflow: FAQs, lead capture and handoff to an admin. Platform and usage fees are separate.','Satu nomor dan satu alur: FAQ, pencatatan prospek, dan pengalihan ke admin. Biaya platform dan pemakaian terpisah.'),'Rp3.5 million','Rp3,5 juta'),
    offer(p('Workflow automation','Otomasi Bisnis'),p('One workflow connecting up to two apps with existing integrations.','Satu alur yang menghubungkan maksimal dua aplikasi dengan integrasi yang sudah tersedia.'),'From Rp4.5 million','Mulai Rp4,5 juta'),
    {name:p('Custom AI agent','AI Agent Kustom'),detail:p('An agent connected to your systems and business rules.','Agen AI yang terhubung ke sistem dan aturan bisnis kamu.'),price:custom},
  ]},
  {id:'social',title:p('Social Media','Kelola Sosmed'),intro:p('Organic content management, separate from paid ads.','Pengelolaan konten organik, terpisah dari iklan berbayar.'),offers:[
    offer(p('Instagram management','Kelola Instagram'),p('One account, eight posts per month, captions, publishing and reporting. No on-site shooting.','Satu akun, delapan konten per bulan, caption, publikasi, dan laporan. Tidak termasuk shooting.'),'Rp3.5 million / month','Rp3,5 juta / bulan'),
  ]},
  {id:'ads',title:p('Advertising','Advertising'),intro:p('Choose Google Ads or Meta Ads. Ad spend is paid separately.','Pilih Google Ads atau Meta Ads. Saldo iklan dibayar terpisah.'),offers:[
    offer(p('Manage Meta Ads','Kelola Meta Ads'),p('Campaign management and reporting for Facebook and Instagram Ads.','Pengelolaan kampanye dan laporan untuk iklan Facebook dan Instagram.'),'Rp2.5 million / month','Rp2,5 juta / bulan'),
    offer(p('Manage Google Ads','Kelola Google Ads'),p('Campaign management and reporting for Google Ads.','Pengelolaan kampanye dan laporan untuk Google Ads.'),'Rp2.5 million / month','Rp2,5 juta / bulan'),
  ]},
  {id:'security',title:p('Security','Security'),intro:p('Security work with documented scope and written authorization.','Pekerjaan keamanan dengan cakupan yang jelas dan izin tertulis.'),offers:[
    {name:p('Website hardening','Penguatan Keamanan Website'),detail:p('Review and improve security settings on an agreed website.','Tinjau dan perkuat konfigurasi keamanan website sesuai cakupan.'),price:custom},
    {name:p('Web & API security assessment','Asesmen Keamanan Web & API'),detail:p('An assessment and prioritized recommendations for agreed systems.','Asesmen dan rekomendasi perbaikan untuk sistem yang disepakati.'),price:custom},
  ]},
];
export default function Pricelist({lang}:{lang:Lang}){
  const [active,setActive]=useState('deployment');
  const t=(v:Pair)=>v[lang==='en'?0:1];
  const href=(name:Pair)=>'https://wa.me/6285143405661?text='+encodeURIComponent(t(p('Hello DACA Labs, I would like to ask about '+name[0]+'.','Halo DACA Labs, saya ingin tanya tentang '+name[1]+'.')));
  return <section id="pricelist" className="section pricing" aria-labelledby="pricing-title">
    <div className="section-head"><span className="eyebrow">DACA LABS</span><div><h2 id="pricing-title">Pricelist</h2><p>{t(p('Choose a service to see its price and what’s included.','Pilih layanan untuk melihat harga dan cakupannya.'))}</p></div></div>
    <div className="pricing-filters" role="group" aria-label={t(p('Service categories','Kategori layanan'))}>
      {groups.map(g=><button key={g.id} type="button" aria-pressed={active===g.id} aria-controls={'prices-'+g.id} onClick={()=>setActive(g.id)}>{t(g.title)}</button>)}
    </div>
    {groups.map(g=><div key={g.id} id={'prices-'+g.id} hidden={active!==g.id} className="pricing-panel">
      <p className="pricing-intro">{t(g.intro)}</p>
      <ul className="pricing-list">{g.offers.map(o=><li key={o.name[0]}>
        <div><h3>{t(o.name)}</h3><p>{t(o.detail)}</p></div>
        <div className="pricing-action"><strong>{t(o.price)}</strong><a href={href(o.name)} target="_blank" rel="noopener noreferrer" aria-label={t(p('Ask about '+o.name[0]+' on WhatsApp','Tanya '+o.name[1]+' lewat WhatsApp'))}>{t(p('Ask on WhatsApp','Tanya via WhatsApp'))}</a></div>
      </li>)}</ul>
      {g.note&&<p className="pricing-note">{t(g.note)}</p>}
    </div>)}
  </section>;
}
