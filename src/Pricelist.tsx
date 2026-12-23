import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,ArrowLeft,ArrowDown,Maximize2,X,MessageCircle,Phone,FileText,CircleCheck} from 'lucide-react';
import {p,type Lang,type Pair} from './content';
import './Pricelist.css';
import {PriceArtwork} from './PriceArtwork';
import {usd,usdRange} from './currency';

function ExpandableSocialArtwork({src, alt, label, closeLabel, className, width, height, background}:{
  src:string; alt:string; label:string; closeLabel:string; className:string; width:number; height:number; background?:string;
}){
  const dialog=useRef<HTMLDialogElement>(null);
  return <>
    <button type="button" className={className} aria-label={label} aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()} style={{width:'100%',border:0,padding:0,cursor:'zoom-in',background}}>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async"/>
      <span className="pricing-art-brand" aria-hidden="true" style={{display:'grid',placeItems:'center',width:24,height:24,borderRadius:4,background:'#111b39',top:'auto',bottom:6,right:6}}><Maximize2 size={13} style={{width:13,height:13}}/></span>
    </button>
    <dialog ref={dialog} aria-label={label} onClick={event=>{if(event.target===event.currentTarget)event.currentTarget.close();}} style={{position:'fixed',inset:0,margin:'auto',width:`min(96vw, 1500px, ${90*width/height}dvh)`,height:'fit-content',maxWidth:'none',maxHeight:'none',background:'transparent',border:0,padding:0,color:'#fff',overflow:'visible'}}>
      <button type="button" onClick={()=>dialog.current?.close()} aria-label={closeLabel} style={{position:'absolute',top:8,right:8,zIndex:1,display:'grid',placeItems:'center',width:44,height:44,padding:0,border:'1px solid rgba(255,255,255,.35)',borderRadius:'50%',color:'#fff',background:'rgba(0,0,0,.78)',cursor:'pointer'}}><X size={22} aria-hidden="true"/></button>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{display:'block',width:'100%',height:'auto'}}/>
    </dialog>
  </>;
}

const productDemoAssets='/assets/catalogue/';
const clampDemo=(x:number)=>Math.min(1,Math.max(0,x));
const easeDemo=(x:number)=>x*x*(3-2*x);
function ScrollProductArtwork({lang,premium=false}:{lang:Lang;premium?:boolean}){
  const frame=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=frame.current;
    if(!el)return;
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible=false,raf=0;
    const paint=()=>{
      raf=0;
      if(!visible||motion.matches)return;
      const {top,height}=el.getBoundingClientRect();
      const viewport=window.innerHeight;
      const progress=clampDemo((viewport*.77-top-height*.5)/(viewport*.37));
      const tilt=easeDemo(clampDemo(progress/.76));
      const burst=easeDemo(clampDemo((progress-.24)/.55));
      const trail=easeDemo(clampDemo((progress-.37)/.49));
      el.style.setProperty('--campaign-turn',`${-13+tilt*27}deg`);
      el.style.setProperty('--campaign-bank',`${6-tilt*13}deg`);
      el.style.setProperty('--campaign-lift',`${tilt*-5}%`);
      el.style.setProperty('--campaign-burst',String(burst));
      el.style.setProperty('--campaign-trail',String(trail));
      el.style.setProperty('--campaign-light',`${12+tilt*76}%`);
      if(premium){
        const open=easeDemo(clampDemo((progress-.09)/.42));
        const spray=easeDemo(clampDemo((progress-.52)/.31));
        el.style.setProperty('--perfume-open',String(open));
        el.style.setProperty('--perfume-spray',String(spray));
      }
    };
    const schedule=()=>{if(visible&&!motion.matches&&!raf)raf=window.requestAnimationFrame(paint);};
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();});
    observer.observe(el);
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    motion.addEventListener('change',schedule);
    return ()=>{
      observer.disconnect();
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      motion.removeEventListener('change',schedule);
      window.cancelAnimationFrame(raf);
    };
  },[premium]);
  const id=lang==='id';
  return <div className={`pricing-art pricing-scroll-campaign ${premium?'pricing-campaign-premium':'pricing-campaign-citrus'}`} ref={frame}>
    <div className="pricing-campaign-copy">
      <strong>WEBSITE 3D<br/>{premium?'PREMIUM CUSTOM':'STARTER'}</strong>
      {premium?<span style={{width:'49cqi',fontSize:'min(2.62cqi, 11px)',marginTop:'1.55cqi',lineHeight:1.12,textSizeAdjust:'100%',WebkitTextSizeAdjust:'100%',overflowWrap:'anywhere'}}>{id?'Dirancang khusus untuk produk atau layanan brand Anda.':'Designed around your brand’s products or services.'}</span>:<span className="pricing-campaign-scroll-hint">{id?<>Gulir untuk lihat<br/>produknya bergerak</>:<>Scroll to see the<br/>product move</>}</span>}
    </div>
    <div className="pricing-campaign-elements" aria-hidden="true">
      {premium?<div className="pricing-campaign-glow"/>:<>
        <i className="pricing-campaign-fruit pricing-campaign-lime"/><i className="pricing-campaign-fruit pricing-campaign-orange"/>
        <i className="pricing-campaign-fruit pricing-campaign-wedge"/><i className="pricing-campaign-fruit pricing-campaign-leaf"/>
      </>}
    </div>
    <div className="pricing-campaign-object">
      {premium?<div className="pricing-perfume-bottle">
        <img className="pricing-perfume-body" src={productDemoAssets+'website-3d-sauvage-cutout.webp'} alt={id?'Botol parfum Sauvage pada ilustrasi konsep website':'Sauvage perfume bottle in a website concept illustration'} width={420} height={840} loading="lazy" decoding="async"/>
        <img className="pricing-perfume-nozzle" src={productDemoAssets+'website-3d-sauvage-nozzle.webp'} alt="" aria-hidden="true" width={450} height={300} loading="lazy" decoding="async"/>
        <img className="pricing-perfume-mist" src={productDemoAssets+'website-3d-sauvage-mist.webp'} alt="" aria-hidden="true" width={600} height={200} loading="lazy" decoding="async"/>
        <img className="pricing-perfume-cap" src={productDemoAssets+'website-3d-sauvage-cutout.webp'} alt="" aria-hidden="true" width={420} height={840} loading="lazy" decoding="async"/>
      </div>:<img src={productDemoAssets+'website-3d-zelu-cutout.webp'} alt={id?'Kaleng Zelu dan elemen citrus':'Zelu can and citrus elements'} width={500} height={750} loading="lazy" decoding="async"/>}
    </div>
  </div>;
}

const catalogueArt: Readonly<Record<string,string>> = {
  "Business landing page": "01-landing-v4",
  "Company website": "02-company-v2",
  "POS setup": "05-pos-owner",
  "Custom POS development": "19-pos-custom",
  "Mobile app development": "20-mobile-app",
  "Google Play release": "06-play-v2",
  "App Store release": "07-ios-v2",
  "WhatsApp Chatbot Starter": "08-chat-starter-v2",
  "WhatsApp chatbot pilot": "09-chat-pilot-v2",
  "AI Sales Agent": "10-ai-sales-agent-v2",
  "Custom AI Agent Development": "18-custom-agent-v2",
  "Manage Meta Ads": "11-meta-v3",
  "Google Search Ads Management": "12-search",
  "Google SEO Management": "13-seo-v2",
  "AI Search Optimization (ChatGPT)": "14-ai-search-v2",
  "Website Security Check": "15-web-safety-v2",
  "Web & API Data Access Review": "16-access-v2",
  "Business Application Security Assessment": "17-business-security-v2"
};

type Offer = {name:Pair; detail:Pair; price:Pair};
const offer=(name:Pair,detail:Pair,en:string,id=en):Offer=>({name,detail,price:p(en,id)});
const custom=p('Request a quote','Minta penawaran');
const groups = [
  {id:'deployment', title:p('Deployment','Deployment'), intro:p('Build or launch a business website, POS, or mobile app. If your app is ready, we can also help submit it to Google Play or the App Store.','Butuh website, POS kasir, atau aplikasi untuk bisnismu? Kami bisa bantu membuat dan menayangkannya. Kalau aplikasimu sudah siap, kami juga bisa membantu pengajuan ke Play Store atau App Store.'), offers:[
    offer(p('Business landing page','Landing Page Bisnis'),p('One responsive page with a WhatsApp or inquiry CTA.','Satu halaman responsif dengan tombol WhatsApp atau formulir.'),'From '+usd(2_900_000),'Mulai Rp2,9 juta'),
    offer(p('Company website','Website Perusahaan'),p('The base package includes up to 5 custom pages for your company profile, services, and portfolio. Need more pages? We tailor the scope and quote to the number of pages and features you need.','Paket dasar mencakup hingga 5 halaman kustom untuk profil perusahaan, layanan, dan portofolio. Jika butuh lebih dari 5 halaman, cakupan dan penawaran disesuaikan dengan jumlah halaman dan fitur yang dibutuhkan.'),'From '+usd(5_000_000),'Mulai Rp5 juta'),
    offer(p('Cinematic 3D Website Starter','Website Cinematic 3D Starter'),p('Showcase one product or campaign on a landing page with one main 3D scene that responds to scrolling. The page is designed to stay lightweight on phones. We agree on the scope before work starts.','Tampilkan satu produk atau kampanye di satu landing page, dengan satu adegan 3D utama yang bergerak saat halaman digulir. Tampilannya dirancang agar tetap ringan di HP. Cakupan disepakati sebelum mulai.'),'From '+usd(9_000_000),'Mulai Rp9 juta'),
    offer(p('Premium Cinematic 3D Website','Website Cinematic 3D Premium'),p('Give visitors more than a visual tour: help them compare before and after, explore materials, or estimate a budget. The story may use multiple 3D scenes or bespoke assets. Interactive tools are scoped separately. Complex builds can reach '+usd(50_000_000)+' depending on the number of pages, scenes and assets.','Bantu calon pelanggan melihat perbandingan sebelum dan sesudah, mencoba pilihan material, atau menghitung kisaran biaya. Alur visualnya bisa memakai beberapa adegan 3D atau aset 3D khusus. Fitur interaktif disepakati sesuai proyek. Proyek kompleks bisa mencapai Rp50 juta, tergantung jumlah halaman, adegan, dan aset.'),'From '+usd(12_000_000),'Mulai Rp12 juta'),
    offer(p('POS setup','Setup POS Kasir'),p('Configure a ready-made POS for one outlet. License and hardware are separate.','Konfigurasi aplikasi POS siap pakai untuk satu outlet. Lisensi dan perangkat terpisah.'),'From '+usd(2_500_000)+' / outlet','Mulai Rp2,5 juta / outlet'),
    {name:p('Custom POS development','Pembuatan POS Kasir Kustom'),detail:p('A cashier system tailored to outlets, inventory, reporting and integrations.','Sistem kasir sesuai kebutuhan outlet, stok, laporan, dan integrasi.'),price:custom},
    {name:p('Mobile app development','Pembuatan Aplikasi Mobile'),detail:p('Android or iOS development based on the features and integrations you need.','Pembuatan aplikasi Android atau iOS sesuai fitur dan integrasi yang dibutuhkan.'),price:custom},
    offer(p('Google Play release','Rilis Google Play Store'),p('Submission assistance for one ready-to-submit Android app.','Jasa pengajuan satu aplikasi Android yang sudah siap rilis.'),usd(4_000_000)+' / app','Rp4 juta / aplikasi'),
    offer(p('App Store release','Rilis Apple App Store'),p('We help submit one ready-to-release iOS app through your Apple Developer account. App development and developer account fees are separate. Apple decides approval and timing.','Kami bantu ajukan satu aplikasi iOS yang sudah siap rilis lewat akun Apple Developer milikmu. Pembuatan aplikasi dan biaya akun developer terpisah. Keputusan dan waktu peninjauan ditentukan Apple.'),usd(6_000_000)+' / app','Rp6 juta / aplikasi'),
  ],note:p('Store release fees cover DACA Labs’ submission service, not app development or developer account fees. Final approval and timing are set by Google or Apple.','Harga rilis adalah jasa pengajuan oleh DACA Labs, bukan biaya pembuatan aplikasi atau akun developer. Keputusan dan waktu persetujuan ditentukan Google atau Apple.')},
  {id:'ai',title:p('Chatbots & AI Agents','Chatbot & AI Agent'),intro:p('Use a chatbot to answer customer questions on WhatsApp, an AI Sales Agent to follow up with leads, or a Custom AI Agent to handle internal tasks like recording invoices.','Pakai chatbot untuk menjawab pertanyaan pelanggan di WhatsApp, AI Sales Agent untuk menindaklanjuti calon pelanggan, atau AI Agent Kustom untuk pekerjaan internal seperti mencatat invoice.'),offers:[
    offer(p('WhatsApp Chatbot Starter','Chatbot WhatsApp Starter'),p('One WhatsApp number, brand voice setup, basic FAQs and one revision. AI tokens are purchased separately based on usage.','Satu nomor WhatsApp, pengaturan gaya bicara sesuai brand, FAQ dasar, dan satu revisi. Token AI diisi terpisah oleh pelanggan sesuai pemakaian.'),'From '+usd(1_000_000),'Mulai Rp1 juta'),
    offer(p('WhatsApp chatbot pilot','Pilot Chatbot WhatsApp'),p('One number and one workflow: FAQs, lead capture and handoff to an admin. Platform and usage fees are separate.','Satu nomor dan satu alur: FAQ, pencatatan prospek, dan pengalihan ke admin. Biaya platform dan pemakaian terpisah.'),usd(3_500_000),'Rp3,5 juta'),
    offer(p('AI Sales Agent','AI Sales Agent'),p('We set up one workflow to capture and qualify leads, follow up, and help book a site survey. The one-time setup covers configuration, integration, testing, and handover. The monthly fee covers monitoring and adjustments to the agreed workflow. AI, messaging, and calling usage are billed separately. AI calling is offered only after a compatible number and workflow have been tested.','Kami siapkan satu alur untuk mencatat dan menyaring prospek, melakukan follow-up, lalu membantu menjadwalkan survei. Biaya setup sekali mencakup pemasangan, integrasi, uji coba, dan serah terima. Biaya bulanan mencakup pemantauan dan penyesuaian alur yang disepakati. Pemakaian AI, pesan, dan telepon ditagih terpisah. Panggilan AI ditawarkan setelah nomor dan alurnya lolos uji.'),custom[0],custom[1]),
    {name:p('Custom AI Agent Development','Pembuatan AI Agent Kustom'),detail:p('Automate repetitive internal work across tools you already use. For example, the agent reads an invoice and prepares the entry, your team checks and approves it, then the data goes into bookkeeping. The workflow, integrations, and approval steps are agreed before work begins.','Otomatiskan pekerjaan internal yang berulang di aplikasi yang sudah Anda pakai. Contohnya, agen membaca invoice dan menyiapkan data, admin memeriksa dan menyetujui, lalu data masuk pembukuan. Alur, integrasi, dan tahap persetujuan disepakati sebelum pengerjaan.'),price:custom},
  ]},
  {id:'social',title:p('Social Media','Kelola Sosial Media'),intro:p('Three ways to grow: organic content, content plus Meta Ads, or campaigns across up to two ad channels.','Tiga pilihan: konten organik, konten + Meta Ads, atau kampanye di maksimal dua kanal iklan.'),offers:[
    offer(p('Social Media Starter','Social Media Starter'),p('Monthly management of one Instagram account: organic content creation, captions, scheduling, and monthly reporting. Content volume and formats are confirmed in your quote. Ad management is not included.','Manajemen bulanan untuk satu akun Instagram, meliputi produksi konten organik, penulisan caption, penjadwalan, dan laporan bulanan. Jumlah dan format konten dikonfirmasi dalam penawaran. Tidak termasuk pengelolaan iklan.'),usd(2_500_000)+' / month','Rp2,5 juta / bulan'),
    offer(p('Social + Ads Growth','Social + Ads Growth'),p('Monthly management of one Instagram account, with organic content creation, two ad concepts and four variations in total, Meta Ads management targeting relevant potential customers, weekly optimization, and reporting on tracked WhatsApp conversations. Content volume and formats are confirmed in your quote. Clients pay their Meta ad spend separately.','Manajemen bulanan untuk satu akun Instagram, termasuk produksi konten organik, dua konsep iklan dengan total empat variasi, pengelolaan Meta Ads yang menargetkan calon pelanggan relevan, optimasi mingguan, dan laporan percakapan WhatsApp yang tercatat. Jumlah dan format konten dikonfirmasi dalam penawaran. Saldo iklan Meta dibayar terpisah oleh klien.'),usd(6_500_000)+' / month','Rp6,5 juta / bulan'),
    offer(p('Custom Strategy & Campaigns','Strategi & Kampanye Custom'),p('We build a campaign plan around your business goals, then coordinate content and manage up to two ad channels. We report on leads where tracking is available. Content, ad creative, ad spend, and service scope are agreed in the proposal.','Kami susun strategi kampanye sesuai tujuan bisnismu, lalu menyelaraskan konten dan mengelola maksimal dua kanal iklan. Prospek dilaporkan jika pelacakan tersedia. Cakupan layanan, konten, materi iklan, dan anggaran iklan disepakati dalam penawaran.'),custom[0],custom[1]),
  ]},
  {id:'ads',title:p('Ads & Search','Iklan & Pencarian'),intro:p('Choose paid campaigns or improve how easily people find your website through organic search. Organic search services do not require an ad budget.','Pilih iklan berbayar atau optimasi supaya bisnis lebih mudah ditemukan lewat hasil pencarian. Layanan SEO tidak memerlukan saldo iklan.'),offers:[
    offer(p('Manage Meta Ads','Kelola Iklan Facebook & Instagram (Meta Ads)'),p('One Meta ad account, campaign setup, weekly optimization, up to two static ad variations using your existing assets, and reporting on tracked WhatsApp conversations. Ad spend and new photo or video production are separate.','Satu akun iklan Meta, setup kampanye, optimasi mingguan, hingga dua variasi iklan statis dari aset yang kamu punya, dan laporan percakapan WhatsApp yang tercatat. Saldo iklan serta produksi foto atau video baru terpisah.'),'From '+usd(4_000_000)+' / month','Mulai Rp4 juta / bulan'),
    offer(p('Google Search Ads Management','Kelola Google Search Ads'),p('Keyword research, Search campaign setup, weekly optimization and reporting. Chat or form conversions are tracked where your setup supports it. Ad spend is paid separately.','Riset kata kunci, setup iklan di hasil pencarian Google, optimasi mingguan, dan laporan. Chat atau formulir dilacak jika pengaturan websitemu mendukung. Saldo iklan dibayar terpisah.'),'From '+usd(3_500_000)+' / month','Mulai Rp3,5 juta / bulan'),
    offer(p('Google SEO Management','Kelola SEO Google'),p('For one website, we research what customers search for, then improve agreed priority pages: page titles, descriptions, and on-page content. We review Google Search Console data when access is available and send a monthly progress report. This is organic SEO, not Google Ads. Billed monthly with a 3-month minimum commitment (US$585 total for the first 3 months).','Untuk satu website, kami riset apa yang dicari calon pelanggan, lalu benahi halaman prioritas yang disepakati: judul, deskripsi, dan isi halaman. Kami tinjau data Google Search Console jika akses tersedia dan kirim laporan progres bulanan. Ini SEO organik, bukan Google Ads. Ditagih bulanan dengan kontrak minimal 3 bulan (total Rp10,5 juta untuk 3 bulan pertama).'),usd(3_500_000)+' / month','Rp3,5 juta / bulan'),
    offer(p('AI Search Optimization (ChatGPT)','Optimasi Pencarian AI (ChatGPT)'),p('For one website, we map the questions buyers ask in AI search and update up to two pages per month so they give clear, verifiable answers. We periodically repeat relevant queries in ChatGPT Search and report content changes and any observed citations. Billed monthly, minimum three months. Mentions and citations are not guaranteed.','Untuk satu website, kami petakan pertanyaan yang calon pelanggan ajukan ke pencarian AI, lalu perbarui hingga dua halaman per bulan agar jawabannya jelas dan bisa diverifikasi. Kami ulangi pertanyaan yang relevan di ChatGPT Search secara berkala dan laporkan perubahan konten serta rujukan yang terlihat. Dibayar bulanan, minimal tiga bulan. Penyebutan dan rujukan tidak dijamin.'),'From '+usd(5_000_000)+' / month','Mulai Rp5 juta / bulan'),
  ]},
  {id:'security',title:p('Web, App & Data Security','Keamanan Web, Aplikasi & Data'),intro:p('Check who can view or change business data through your website or application. Choose a review that matches your system. We work only within the agreed scope and with written authorization.','Periksa siapa yang bisa melihat atau mengubah data bisnis melalui website atau aplikasi. Pilih pemeriksaan yang sesuai dengan sistemmu, tanpa harus mulai dari pilihan pertama. Kami hanya bekerja dalam cakupan yang disepakati dan dengan izin tertulis.'),offers:[
    offer(p('Website Security Check','Cek Keamanan Website'),p('A configuration review for a simple business website, plus a short report of recommended improvements. Implementation is separate.','Pemeriksaan konfigurasi untuk satu website profil sederhana, dengan laporan singkat dan saran perbaikan. Pelaksanaan perbaikan terpisah.'),usdRange(3_000_000,5_000_000),'Rp3–5 juta'),
    offer(p('Web & API Data Access Review','Asesmen Hak Akses Data (Web & API)'),p('We review who can view or change customer and business data on one small website or one API, within an agreed scope. You get a report of access risks, in order of priority, with an explanation of which fixes to tackle first. Implementing fixes is a separate service.','Kami meninjau siapa yang bisa melihat atau mengubah data pelanggan dan data bisnis pada satu website kecil atau satu API, sesuai cakupan yang disepakati. Anda mendapat laporan risiko akses yang diurutkan menurut prioritas, dengan penjelasan perbaikan mana yang perlu didahulukan. Pelaksanaan perbaikan adalah layanan terpisah.'),'From '+usd(9_000_000),'Mulai Rp9 juta'),
    offer(p('Business Application Security Assessment','Asesmen Keamanan Aplikasi Bisnis'),p('For business applications with multiple user roles, important workflows, or connected data sources. The range is indicative; larger scopes are quoted separately.','Untuk aplikasi bisnis dengan beberapa jenis pengguna, alur penting, atau sumber data yang saling terhubung. Rentang harga ini perkiraan; cakupan yang lebih luas diberi penawaran khusus.'),usdRange(15_000_000,35_000_000)+' estimated','Estimasi Rp15–35 juta'),
  ],repair:{name:p('Website Security Hardening','Penguatan Keamanan Website'),detail:p('A separate engagement for agreed configuration improvements. Availability and price are confirmed after a scope review.','Pekerjaan terpisah untuk penguatan konfigurasi yang disepakati. Ketersediaan dan harga dikonfirmasi setelah peninjauan cakupan.'),price:custom}},
];
const highlights:Record<string,Pair> = {
  'Website Security Check':p('Know which website security settings to fix first.','Ketahui pengaturan keamanan mana yang perlu dibenahi dulu.'),
  'Web & API Data Access Review':p('See who can view or change customer data, and what to fix first.','Ketahui siapa yang bisa melihat atau mengubah data pelanggan, dan mana yang perlu dibenahi dulu.'),
  'App Store release':p('Already have an iPhone app? We help submit it for Apple’s review.','Aplikasi iPhone sudah siap? Kami bantu ajukan untuk ditinjau Apple.'),
  'Google SEO Management':p('Keyword research, updates to priority pages, and monthly Google Search reporting.','Riset kata kunci, perbaikan halaman prioritas, dan laporan Google Search bulanan.'),
  'AI Search Optimization (ChatGPT)':p('Content improvements on up to two pages per month, plus checks in ChatGPT Search.','Perbaikan konten hingga dua halaman per bulan dan pemantauan di ChatGPT Search.'),
};
const benefits:Record<string,Pair[]> = {
  deployment:[
    p('Give one offer a clear path to inquiries.','Arahkan pengunjung dari satu penawaran langsung ke jalur tanya atau pemesanan.'),
    p('Help customers see what you do, find your work, and contact you in one place.','Bantu calon pelanggan mengenal layanan, melihat portofolio, dan menemukan kontak di satu tempat.'),
    p('Show a product or brand story through motion, with a lighter experience on phones.','Ceritakan produk atau brand dengan gerakan saat digulir, tanpa memaksakan tampilan berat di HP.'),
    p('Give a flagship launch an interactive story designed around your product.','Tampilkan produk unggulan dengan cerita interaktif yang dirancang khusus untuk brand-mu.'),
    p('Start recording sales at one outlet with a ready-made system.','Mulai mencatat transaksi di satu outlet dengan sistem siap pakai.'),
    p('Bring cashier records, stock, and outlet reports into one system.','Satukan catatan kasir, stok, dan laporan outlet dalam satu sistem.'),
    p('Give customers or staff a dedicated mobile workflow.','Sediakan cara kerja khusus di HP untuk pelanggan atau tim.'),
    p('Get help through the Google Play submission process.','Dapatkan bantuan mengurus pengajuan aplikasi ke Google Play.'),
    p('Get help through the App Store submission process.','Dapatkan bantuan mengurus pengajuan aplikasi ke App Store.'),
  ],
  ai:[
    p('Give customers a consistent first reply in your brand’s voice.','Berikan balasan awal yang konsisten dengan gaya bicara brand-mu.'),
    p('Reduce repeated replies while letting staff handle conversations that need a person.','Kurangi balasan berulang; percakapan yang butuh manusia tetap bisa diambil alih admin.'),
    p('Follow up with leads sooner and hand off survey bookings with the right context.','Tindak lanjuti prospek lebih cepat dan teruskan jadwal survei beserta ringkasannya ke tim.'),
    p('Offload a recurring task while keeping its rules tied to your business.','Alihkan tugas berulang ke agen AI yang mengikuti aturan bisnismu.'),
  ],
  social:[
    p('Keep Instagram active without planning and publishing every post yourself.','Jaga Instagram tetap aktif tanpa harus merencanakan dan menerbitkan semuanya sendiri.'),
    p('Publish regularly and test which ad messages bring people into chat.','Jaga konten tetap rutin sambil menguji materi iklan yang mendorong calon pelanggan untuk chat.'),
    p('Coordinate content and campaigns across channels with one plan.','Jalankan konten dan kampanye lintas kanal dengan satu rencana.'),
  ],
  ads:[
    p('Test which offers and creatives attract interest on Instagram and Facebook.','Ukur penawaran dan materi iklan mana yang paling menarik minat di Instagram dan Facebook.'),
    p('Reach people already searching for what you sell and see which searches lead to inquiries where tracking is available.','Jangkau orang yang sudah mencari produk atau jasamu, lalu lihat pencarian mana yang menghasilkan pertanyaan jika bisa dilacak.'),
    p('Help customers find your services in unpaid Google results.','Bantu calon pelanggan menemukan layananmu di hasil Google organik.'),
    p('Make it easier for AI search to find and reference clear answers about your services.','Buat jawaban tentang layananmu lebih mudah ditemukan dan dirujuk oleh pencarian AI.'),
  ],
  security:[
    p('Know which basic changes to make first without buying a full assessment.','Tahu konfigurasi dasar mana yang perlu dibenahi dulu tanpa membeli asesmen menyeluruh.'),
    p('Help your team focus first on access risks that could expose or let the wrong people change important data.','Bantu tim Anda mendahulukan risiko akses yang bisa membuat data penting terlihat atau diubah oleh pihak yang tidak berhak.'),
    p('Make it easier to decide which business risks to prioritize when systems connect.','Lebih mudah menentukan risiko mana yang diprioritaskan ketika beberapa sistem saling terhubung.'),
  ],
};
const chooser = [
  p('Launch a site, POS or app','Tayangkan website, POS, atau aplikasi'),
  p('Reply and work faster','Percepat balasan dan pekerjaan rutin'),
  p('Publish consistently','Jaga konten tetap rutin'),
  p('Ads or organic search','Lewat iklan atau hasil pencarian'),
  p('Know what to fix first','Tahu risiko yang perlu dibenahi dulu'),
];
const questions=[
  [p('What does “from” mean?','Apa arti harga “mulai dari”?'),p('It covers the smallest scope described. We agree on deliverables, exclusions and the final quote before starting.','Angka itu berlaku untuk cakupan terkecil yang tertulis. Hasil kerja, pengecualian, dan harga akhir disepakati sebelum mulai.')],
  [p('Are platform fees included?','Apakah biaya platform sudah termasuk?'),p('Ad spend, developer accounts and third-party fees are separate where noted. Complex builds and security fixes are quoted separately.','Saldo iklan, akun developer, dan biaya pihak ketiga terpisah jika disebutkan. Pembuatan sistem kompleks dan perbaikan keamanan ditawarkan terpisah.')],
  [p('What should I send first?','Apa yang perlu aku kirim dulu?'),p('Share what you want to improve, any existing setup, and your target timeline. No passwords or sensitive information in WhatsApp.','Cukup ceritakan apa yang ingin dibenahi, sistem yang sudah dipakai, dan target waktunya. Jangan kirim kata sandi atau data sensitif lewat WhatsApp.')],
];
export default function Pricelist(){
  const [lang,setLang]=useState<Lang>('en');
  useEffect(()=>{try{if(localStorage.getItem('daca-lang')==='id')setLang('id')}catch{}},[]);
  useEffect(()=>{document.documentElement.lang=lang;document.title=lang==='id'?'Pricelist Layanan Digital, AI & Keamanan | DACA Labs':'Digital, AI & Security Pricelist | DACA Labs'},[lang]);
  const t=(v:Pair)=>v[lang==='en'?0:1];
  const changeLang=(l:Lang)=>{setLang(l);try{localStorage.setItem('daca-lang',l)}catch{}};
  const href=(name?:Pair)=>'https://wa.me/6285143405661?text='+encodeURIComponent(name?t(p('Hello DACA Labs, I’d like to discuss '+name[0]+'.','Halo DACA Labs, saya ingin tanya tentang '+name[1]+'.')):t(p('Hello DACA Labs, I’d like help choosing a service.','Halo DACA Labs, saya ingin dibantu memilih layanan.')));
  const renderOffers=(g:(typeof groups)[number],start=0,end=g.offers.length)=><ul className="pricing-list">{g.offers.slice(start,end).map((o,idx)=>{
          const j=start+idx;
          const artwork=o.name[0]==='Manage Meta Ads'?'11-meta-v4':o.name[0]==='Google Search Ads Management'?'12-search-v2':catalogueArt[o.name[0]];
          const newDeploymentArtwork=artwork==='06-play-v2'||artwork==='07-ios-v2'||artwork==='05-pos-owner'||artwork==='19-pos-custom'||artwork==='20-mobile-app';
          const starter=o.name[0]==='WhatsApp Chatbot Starter';
          const featured=o.name[0]==='Social + Ads Growth';
          return <li key={o.name[0]} className={featured?"pricing-card pricing-card-featured":"pricing-card"}>
            {g.id==='social'&&o.name[0]==='Social Media Starter'?(
              <ExpandableSocialArtwork className="pricing-art pricing-art-social pricing-art-starter-photo pricing-art-social-catalog pricing-art-social-starter" src={`/assets/social-media-starter-${lang}.webp`} alt={t(p('Illustrative example of a social media feed before and after a redesign.','Contoh ilustrasi feed sosial media sebelum dan sesudah ditata ulang.'))} label={t(p('Enlarge image: ','Perbesar gambar: '))+t(o.name)} closeLabel={t(p('Close image','Tutup gambar'))} width={1600} height={900}/>
            ):g.id==='social'&&featured?(
              <ExpandableSocialArtwork className="pricing-art pricing-art-social pricing-art-starter-photo pricing-art-social-catalog pricing-art-growth-photo" src={`/assets/social-ads-growth-wide-${lang}.webp`} alt={t(p('Example of a social media post adapted into a sponsored ad, with ad monitoring.','Contoh konten sosial media yang diolah jadi iklan Bersponsor, dengan pemantauan iklan.'))} label={t(p('Enlarge image: ','Perbesar gambar: '))+t(o.name)} closeLabel={t(p('Close image','Tutup gambar'))} width={1936} height={900}/>
            ):g.id==='social'&&o.name[0]==='Custom Strategy & Campaigns'?(
              <ExpandableSocialArtwork className="pricing-art pricing-art-social pricing-art-starter-photo pricing-art-social-catalog" background="#174bdc" src={`/assets/daca-custom-campaign-${lang}.webp`} alt={t(p('One campaign plan connects organic social content, Meta ads, and Google Search ads.','Satu rencana kampanye menyatukan konten organik, iklan Meta, dan iklan Google Search.'))} label={t(p('Enlarge image: ','Perbesar gambar: '))+t(o.name)} closeLabel={t(p('Close image','Tutup gambar'))} width={1840} height={855}/>
            ):o.name[0]==='Cinematic 3D Website Starter'?(
              <ScrollProductArtwork lang={lang}/>
            ):o.name[0]==='Premium Cinematic 3D Website'?(
              <ScrollProductArtwork lang={lang} premium/>
            ):artwork?(
              <ExpandableSocialArtwork className="pricing-art pricing-art-starter-photo pricing-art-social-catalog" background={artwork==='01-landing-v4'?'linear-gradient(180deg,#010a29 0%,#011349 26%,#010b2a 49%,#030718 59%,#b4bac5 64%,#f1fbff 72%,#d4dfed 81%,#cbd8e7 89%,#949eae 100%) left / 50% 100% no-repeat,linear-gradient(180deg,#010a28 0%,#011042 26%,#020d2f 49%,#080b16 59%,#4b4541 64%,#876f5b 72%,#4d2103 81%,#a18770 89%,#9a9491 100%) right / 50% 100% no-repeat':'#11245d'} src={`/assets/catalogue/${artwork}-${(artwork==='12-search-v2'||artwork==='10-ai-sales-agent-v2')?'id':lang}.webp`} alt={artwork==='05-pos-owner'?t(p('Illustrative mobile sales dashboard for one outlet, where supported by the POS app.','Contoh laporan penjualan satu outlet di HP, jika didukung aplikasi POS.')):artwork==='19-pos-custom'?t(p('Example: a completed sale updates stock from 24 to 23.','Contoh: transaksi yang berhasil memperbarui stok dari 24 menjadi 23.')):artwork==='20-mobile-app'?t(p('Example: a customer chooses a time and confirms a booking in the app.','Contoh: pelanggan memilih jadwal dan mengonfirmasi booking di aplikasi.')):t(p('Illustration: ','Ilustrasi: '))+t(o.name)} label={t(p('Enlarge image: ','Perbesar gambar: '))+t(o.name)} closeLabel={t(p('Close image','Tutup gambar'))} width={newDeploymentArtwork?1840:artwork==='01-landing-v4'?1724:(artwork==='08-chat-starter-v2'||artwork==='09-chat-pilot-v2'||(artwork==='10-ai-sales-agent-v2'||artwork==='18-custom-agent-v2'||artwork==='13-seo-v2'||artwork==='14-ai-search-v2'||artwork==='15-web-safety-v2'||artwork==='16-access-v2'||artwork==='17-business-security-v2'))?1840:1936} height={newDeploymentArtwork?855:artwork==='01-landing-v4'?912:(artwork==='08-chat-starter-v2'||artwork==='09-chat-pilot-v2'||(artwork==='10-ai-sales-agent-v2'||artwork==='18-custom-agent-v2'||artwork==='13-seo-v2'||artwork==='14-ai-search-v2'||artwork==='15-web-safety-v2'||artwork==='16-access-v2'||artwork==='17-business-security-v2'))?855:900}/>
            ):<PriceArtwork group={g.id} index={j+1} storeLogo={o.name[0]==='App Store release'?'apple-app-store':o.name[0]==='Google Play release'?'google-play':undefined}/>}
            <div className="pricing-card-body">
              {(starter||featured)&&<span className="pricing-card-tag mono">{starter?t(p('GOOD FIRST STEP','PAKET AWAL')):t(p('RECOMMENDED','REKOMENDASI'))}</span>}
              <h3>{o.name[0]==='AI Sales Agent'?t(p('AI Sales Agent Chatbot','Chatbot AI Sales Agent')):t(o.name)}</h3>
              {o.name[0]==='Custom AI Agent Development'&&<div style={{display:'grid',gap:4}}>
                <div style={{display:'flex',flexWrap:'wrap',gap:'6px 12px',fontSize:'.8rem',color:'#27365c'}}>
                  <span style={{display:'inline-flex',alignItems:'center',gap:4}}><FileText size={15} aria-hidden="true"/>{t(p('Read documents and move data','Baca dokumen dan pindahkan data'))}</span>
                  <span style={{display:'inline-flex',alignItems:'center',gap:4}}><CircleCheck size={15} aria-hidden="true"/>{t(p('Admin approval','Persetujuan admin'))}</span>
                </div>
                <p className="pricing-note" style={{margin:0,fontWeight:650}}>{t(p('Free consultation · Integrations scoped to your needs','Konsultasi gratis · Integrasi sesuai kebutuhan'))}</p>
                <div style={{display:'flex',flexWrap:'wrap',alignItems:'center',gap:4}} aria-label={t(p('Example technologies, selected per project','Contoh teknologi, dipilih sesuai proyek'))}>
                  <span className="pricing-note" style={{margin:0,fontSize:'.72rem'}}>{t(p('Example technologies:','Contoh teknologi:'))}</span>
                  {['OpenAI','Claude','n8n','Google Sheets'].map(name=><span key={name} style={{fontSize:'.72rem',border:'1px solid #d4def7',borderRadius:5,padding:'1px 5px',color:'#27365c'}}>{name}</span>)}
                </div>
              </div>}
              {o.name[0]==='AI Sales Agent'&&<div style={{display:'grid',gap:4}}>
                <div style={{display:'flex',flexWrap:'wrap',gap:'6px 12px',fontSize:'.8rem',color:'#27365c'}}>
                  <span style={{display:'inline-flex',alignItems:'center',gap:4}}><MessageCircle size={15} aria-hidden="true"/>{t(p('Lead follow-up by chat','Follow-up lewat chat'))}</span>
                  <span style={{display:'inline-flex',alignItems:'center',gap:4}}><Phone size={15} aria-hidden="true"/>{t(p('Optional AI calls','Telepon AI opsional'))}</span>
                </div>
                <p className="pricing-note" style={{margin:0,fontWeight:650}}>{t(p('Free consultation · 24/7 chatbot','Konsultasi gratis · Bot aktif 24/7'))}</p>
                <div style={{display:'flex',flexWrap:'wrap',alignItems:'center',gap:4}} aria-label={t(p('Example technologies, selected per project','Contoh teknologi, dipilih sesuai proyek'))}>
                  <span className="pricing-note" style={{margin:0,fontSize:'.72rem'}}>{t(p('Example technologies:','Contoh teknologi:'))}</span>
                  {['Vapi','Claude','OpenAI','LangGraph','RAG','ElevenLabs'].map(name=><span key={name} style={{fontSize:'.72rem',border:'1px solid #d4def7',borderRadius:5,padding:'1px 5px',color:'#27365c'}}>{name}</span>)}
                </div>
              </div>}
              {o.name[0]!=='AI Sales Agent'&&o.name[0]!=='Custom AI Agent Development'&&<strong className="pricing-card-price">{t(o.price)}</strong>}
              {highlights[o.name[0]]&&<p className="pricing-card-highlight">{t(highlights[o.name[0]])}</p>}
              <details className="pricing-card-details"><summary>{t(p('Benefits & scope','Manfaat & cakupan'))}</summary><p className="pricing-benefit">{t(benefits[g.id][j])}</p><p>{t(o.detail)}</p>{o.name[0]==='AI Sales Agent'&&<><p className="pricing-note">{t(p('Setup, management, and usage are quoted around your workflow and lead volume.','Biaya setup, pengelolaan, dan pemakaian disesuaikan dengan alur kerja dan jumlah prospek Anda.'))}</p><a className="pricing-card-cta" href={'https://wa.me/6285143405661?text='+encodeURIComponent(t(p('Hello DACA Labs, I’d like to request a quote for the AI Sales Agent Chatbot.\nBusiness name: \nWhat I’d like to automate: \nApproximate leads per month: ','Halo DACA Labs, saya ingin minta penawaran untuk Chatbot AI Sales Agent.\nNama bisnis: \nAlur yang ingin diotomatisasi: \nPerkiraan jumlah prospek per bulan: ')))} target="_blank" rel="noopener noreferrer">{t(p('Request a quote via WhatsApp','Minta penawaran'))}<ArrowUpRight size={14} aria-hidden="true"/></a></>}{o.name[0]==='Custom AI Agent Development'&&<a className="pricing-card-cta" href={'https://wa.me/6285143405661?text='+encodeURIComponent(t(p('Hello DACA Labs, I’d like to request a quote for Custom AI Agent Development.\nBusiness name: \nWorkflow I’d like to automate: \nApps we already use: ','Halo DACA Labs, saya ingin minta penawaran untuk Pembuatan AI Agent Kustom.\nNama bisnis: \nAlur yang ingin diotomatisasi: \nAplikasi yang sudah dipakai: ')))} target="_blank" rel="noopener noreferrer">{t(p('Request a quote via WhatsApp','Minta penawaran'))}<ArrowUpRight size={14} aria-hidden="true"/></a>}</details>
              {o.name[0]==='AI Search Optimization (ChatGPT)'&&<a className="pricing-card-demo-link" href={lang==='en'?'/pricelist/proyek-barbersmart/en.html':'/pricelist/proyek-barbersmart/'}>{t(p('View testimonial','Lihat testimoni'))}<ArrowUpRight size={14} aria-hidden="true"/></a>}
              {o.name[0]==='AI Sales Agent'&&<a className="pricing-card-demo-link" href={'/pricelist/demo-ai-sales-agent/?lang='+lang}>{t(p('Watch the AI Sales Agent demo','Lihat Demo AI Sales Agent'))}<ArrowUpRight size={14} aria-hidden="true"/></a>}
              {o.name[0]==='Custom AI Agent Development'&&<a className="pricing-card-demo-link" href={'/pricelist/demo-ai-agent-kustom/?lang='+lang}>{t(p('Watch the Custom AI Agent demo','Lihat Demo AI Agent Kustom'))}<ArrowUpRight size={14} aria-hidden="true"/></a>}
              {o.name[0]==='Company website'&&<details className="pricing-card-details pricing-client-portfolio">
                <summary>{t(p('View client portfolio','Lihat portofolio klien'))}</summary>
                <div className="pricing-work-example">
                  <p>{t(p('Gerbang Usaha: business website and partnership catalog.','Gerbang Usaha: website perusahaan dan katalog kemitraan.'))}</p>
                  <a href="https://gerbangusaha.id/" target="_blank" rel="noopener noreferrer">gerbangusaha.id<ArrowUpRight size={14} aria-hidden="true"/></a>
                </div>
              </details>}
              {o.name[0]==='Cinematic 3D Website Starter'&&<details className="pricing-card-details pricing-starter-demos">
                <summary>{t(p('View website demos','Lihat demo website'))}</summary>
                <div className="pricing-starter-demo-links">
                  <a href="https://nike-slider.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label={t(p('Jordan sneaker demo (new tab)','Demo sepatu Jordan (tab baru)'))}>{t(p('Jordan sneakers','Sepatu Jordan'))}<ArrowUpRight size={14} aria-hidden="true"/></a>
                </div>
                <p>{t(p('Visual references only. Features depend on the agreed scope.','Contoh visual. Fitur mengikuti cakupan yang disepakati.'))}</p>
              </details>}
              {o.name[0]==='Premium Cinematic 3D Website'&&<details className="pricing-card-details">
                <summary>{t(p('Project brief guide','Panduan kirim brief'))}</summary>
                <p>{t(p('Share a website or demo you like and tell us what product or service you want to showcase. We’ll design the visual story, 3D scenes, and interactions around your brand.','Kirim referensi website atau demo yang kamu suka dan ceritakan produk atau layanan yang ingin ditampilkan. Kami rancang alur visual, adegan 3D, dan interaksinya khusus untuk brand kamu.'))}</p>
              </details>}
              {g.id==='social'&&o.name[0]==='Social Media Starter'&&<a className="pricing-portfolio-link" href="https://drive.google.com/drive/folders/1pVZXhqRfslkOc3D3PQ0MHgpchNznZ7Av" target="_blank" rel="noopener noreferrer" aria-label={t(p('View portfolio (opens in a new tab)','Lihat portofolio (buka di tab baru)'))}>{t(p('View portfolio','Lihat portofolio'))}<ArrowUpRight size={14} aria-hidden="true"/></a>}
              {g.id==='social'&&featured&&<a className="pricing-portfolio-link" href="/assets/daca-meta-ads-portfolio.webp" target="_blank" rel="noopener noreferrer" aria-label={t(p('View ad portfolio (opens in a new tab)','Lihat portofolio iklan (buka di tab baru)'))}>{t(p('View ad portfolio','Lihat portofolio iklan'))}<ArrowUpRight size={14} aria-hidden="true"/></a>}
              {o.name[0]!=='AI Sales Agent'&&o.name[0]!=='Custom AI Agent Development'&&<a className="pricing-card-cta" href={href(o.name)} target="_blank" rel="noopener noreferrer" aria-label={t(p((starter?'Order ':'Discuss ')+o.name[0]+' via WhatsApp',(starter?'Pesan ':'Diskusikan ')+o.name[1]+' via WhatsApp'))}>{starter?t(p('Order via WhatsApp','Pesan via WhatsApp')):t(p('Discuss via WhatsApp','Diskusikan via WA'))}<ArrowUpRight size={14} aria-hidden="true"/></a>}
            </div>
          </li>;
        })}</ul>
  return <div className="pricing-page">
    <a className="skip" href="#main">{t(p('Skip to content','Langsung ke konten'))}</a>
    <header className="pricing-header"><a className="wordmark" href="/" aria-label="DACA Labs"><img src="/assets/logo.webp" alt=""/>DACA LABS<span>®</span></a><div className="header-actions"><div className="language" aria-label={t(p('Language','Bahasa'))}>{(['en','id'] as Lang[]).map(l=><button key={l} onClick={()=>changeLang(l)} aria-pressed={lang===l}>{l.toUpperCase()}</button>)}</div></div></header>
    <main id="main" className="pricing-main">
      <div className="pricing-hero">
        <a className="pricing-back" href="/"><ArrowLeft size={16} aria-hidden="true"/>{t(p('Back to home','Kembali ke beranda'))}</a>
        <div className="pricing-lead"><div><span className="eyebrow">DACA LABS / PRICELIST</span><h1>{t(p('Know what you’re paying for.','Tahu harganya. Paham manfaatnya.'))}</h1></div><div><p>{t(p('Find the service that solves your next business problem. See what’s included, what’s separate, and what to ask us before you commit.','Pilih layanan sesuai kebutuhan bisnismu. Lihat manfaat, cakupan, dan biaya terpisah sebelum memutuskan.'))}</p><a className="button" href="#choose">{t(p('Compare services','Bandingkan layanan'))}<ArrowDown size={17} aria-hidden="true"/></a></div></div>
        {lang==='en'&&<p className="pricing-currency-note">Prices shown in USD. We confirm the final quote before work begins.</p>}
      </div>
      <nav id="choose" className="pricing-chooser" aria-label={t(p('Service categories','Kategori layanan'))}>
        <h2>{t(p('What do you need right now?','Apa yang ingin kamu bereskan?'))}</h2>
        <ol>{groups.map((g,i)=><li key={g.id}><a href={'#'+g.id}><span className="mono">{'0'+(i+1)}</span><span><strong>{t(g.title)}</strong><small>{t(chooser[i])}</small></span><ArrowUpRight size={18} aria-hidden="true"/></a></li>)}</ol>
      </nav>
      {groups.map((g,i)=><section id={g.id} key={g.id} className="pricing-group" aria-labelledby={'heading-'+g.id}>
        <div className={g.id==='deployment'?"pricing-group-head deployment-group-head":"pricing-group-head"}><span className="eyebrow">{'0'+(i+1)} / {t(p('SERVICES','LAYANAN'))}</span><div><h2 id={'heading-'+g.id}>{t(g.title)}</h2><p>{t(g.intro)}</p></div></div>
        {g.id==='deployment'?<>
          {renderOffers(g,0,4)}
          <details className="pricing-more">
            <summary>
              <span className="pricing-more-show">{t(p('View all '+g.offers.length+' Deployment services','Lihat semua '+g.offers.length+' layanan Deployment'))}</span>
              <span className="pricing-more-hide">{t(p('Show fewer Deployment services','Tampilkan lebih sedikit layanan'))}</span>
              <ArrowDown size={17} aria-hidden="true"/>
            </summary>
            {renderOffers(g,4)}
            {g.note&&<p className="pricing-note">{t(g.note)}</p>}
          </details>
        </>:g.id==='ads'?<>
          <div className="pricing-subgroup"><h3>{t(p('Paid Ads','Iklan berbayar'))}</h3><p>{t(p('Ad spend is paid separately to the platform.','Saldo iklan dibayar terpisah ke platform.'))}</p>{renderOffers(g,0,2)}</div>
          <div className="pricing-subgroup"><h3>{t(p('Organic Search','Pencarian organik'))}</h3><p>{t(p('Choose monthly SEO for Google or content optimization for AI search such as ChatGPT. Neither service requires ad spend.','Pilih pengelolaan SEO bulanan untuk Google atau optimasi konten untuk pencarian AI seperti ChatGPT. Keduanya tidak memerlukan saldo iklan.'))}</p>{renderOffers(g,2)}
          </div>
        </>:renderOffers(g)}
        {g.repair&&<aside className="pricing-repair" aria-labelledby="pricing-repair-title">
          <div><span className="eyebrow">{t(p('SEPARATE SERVICE','JASA TERPISAH'))}</span><h3 id="pricing-repair-title">{t(p('Already have a report and need help fixing it?','Sudah punya laporan dan butuh bantuan perbaikan?'))}</h3><p>{t(p('Website Security Hardening helps address agreed configuration issues. Send us a summary of the work you need so we can confirm the scope and quote.','Penguatan Keamanan Website membantu membenahi konfigurasi yang disepakati. Ceritakan singkat apa yang perlu diperbaiki; kami cek cakupan dan beri penawaran.'))}</p></div>
          <div className="pricing-repair-action"><strong>{t(g.repair.price)}</strong><a className="button" href={href(g.repair.name)} target="_blank" rel="noopener noreferrer">{t(p('Discuss fixes via WhatsApp','Diskusikan perbaikan via WhatsApp'))}<ArrowUpRight size={14} aria-hidden="true"/></a></div>
        </aside>}
      </section>)}
      <section className="pricing-questions" aria-labelledby="pricing-faq"><h2 id="pricing-faq">{t(p('Before you decide','Sebelum kamu memilih'))}</h2><div>{questions.map(([q,a])=><details key={q[0]}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}</div></section>
      <section className="pricing-contact" aria-labelledby="pricing-contact-title"><span className="eyebrow">DACA LABS / WHATSAPP</span><div><h2 id="pricing-contact-title">{t(p('Not sure which service fits?','Belum yakin pilih yang mana?'))}</h2><p>{t(p('Tell us what is slowing you down. We’ll help narrow the options before you request a quote.','Ceritakan kendalamu. Kami bantu pilih layanan yang relevan sebelum kamu minta penawaran.'))}</p><a className="button light" href={href()} target="_blank" rel="noopener noreferrer">{t(p('Discuss on WhatsApp','Diskusi via WhatsApp'))}<ArrowUpRight size={18} aria-hidden="true"/></a><div className="pricing-contact-direct"><a href="https://wa.me/6285143405661" target="_blank" rel="noopener noreferrer">WhatsApp: +62 851-4340-5661</a><a href="mailto:admin@dacalabs.online">Email: admin@dacalabs.online</a></div></div></section>
    </main>
    <footer className="pricing-footer"><a href="/">DACA Labs</a><span>© DACA Labs. {t(p('All rights reserved.','Seluruh hak dilindungi.'))}</span></footer>
  </div>;
}
