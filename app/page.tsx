"use client";

import { useEffect, useRef, useState, useCallback } from "react";

// ── Hook: fires once when element enters viewport ──────────────────────────
function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

export default function Home() {
  const [scrollY, setScrollY]               = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [menuOpen, setMenuOpen]             = useState(false);
  const [cursorPos, setCursorPos]           = useState({ x: -100, y: -100 });

  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const h = (e: MouseEvent) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % testimonials.length), 4500);
    return () => clearInterval(t);
  }, []);

  // ── Intersection Observer refs per section ─────────────────────────────
  const statsRef      = useReveal(0.1);
  const showcaseRef   = useReveal(0.1);
  const statementRef  = useReveal(0.2);
  const productsRef   = useReveal(0.05);
  const whyRef        = useReveal(0.1);
  const testiRef      = useReveal(0.15);
  const storyRef      = useReveal(0.1);
  const ctaRef        = useReveal(0.2);
  const footerRef     = useReveal(0.05);

  // ── Data ───────────────────────────────────────────────────────────────
  const testimonials = [
    { quote: "Kulitku terasa jauh lebih lembut dan cerah. White Secret benar-benar mengubah rutinitas skincare-ku!", name: "AISHA R.", role: "Verified Buyer · Jakarta" },
    { quote: "UV Shield SPF ini surga banget! Nggak greasy, nggak lengket, dan bikin wajah glowing seharian.", name: "SITI N.", role: "Skincare Enthusiast · Bandung" },
    { quote: "Matte Lip Cream Wardah literally nggak perlu touch up. Tahan seharian dari pagi sampai malem!", name: "DEWI P.", role: "Beauty Blogger · Surabaya" },
    { quote: "Setelah 3 tahun pakai Wardah, gak mau pindah ke brand lain. Harga terjangkau tapi kualitasnya premium.", name: "RINA K.", role: "Loyal Customer · Bali" },
  ];

  const products = [
    { name: "Matte Lip Cream", line: "Exclusive Collection", desc: "24 pilihan warna wearable dengan formula dry-free. SPF 20 PA++. Tahan hingga 12 jam, nyaman sepanjang hari.", badge: "ICONIC", img: "https://d2jlkn4m127vak.cloudfront.net/medias/products/variant-1684849802.webp", color: "#FFF0F3", tag: "MAKE UP", price: "Rp69.500", link: "https://www.wardahbeauty.com/en/product/make-up/matte-lip-cream" },
    { name: "UV Shield Sunscreen Gel", line: "UV Shield Series", desc: "SPF 35 PA+++ formula 0% alkohol. Ringan, tidak lengket, dengan Vitamin E & B5 untuk nutrisi kulit harian.", badge: "NO. 1 SUNCARE", img: "https://d2jlkn4m127vak.cloudfront.net/medias/products/slides-2-1692066102.webp", color: "#EFF6FF", tag: "SKINCARE", price: "Rp55.000", link: "https://www.wardahbeauty.com/en/product/skincare/uv-shield-essential-gel-sunscreen-serum-spf-35-pa" },
    { name: "Matte Lip Cream – Peach", line: "Shade: Peach of Mind", desc: "Shade favorit! Warna peach segar yang memberi efek fresh. Cocok untuk semua warna kulit Asia.", badge: "FAN FAVORITE", img: "https://d2jlkn4m127vak.cloudfront.net/medias/products/variant-1684850662.webp", color: "#FDF5F0", tag: "MAKE UP", price: "Rp69.500", link: "https://www.wardahbeauty.com/en/product/make-up/matte-lip-cream" },
    { name: "Matte Lip Cream – Nude", line: "Shade: Creampuccino", desc: "Shade nude kecokelatan ikonik. Favorit beauty vlogger! Cocok untuk kulit putih hingga sawo matang.", badge: "BESTSELLER", img: "https://d2jlkn4m127vak.cloudfront.net/medias/products/variant-1684850730.webp", color: "#FEF9F5", tag: "MAKE UP", price: "Rp69.500", link: "https://www.wardahbeauty.com/en/product/make-up/matte-lip-cream" },
  ];

  const whyCards = [
    { icon: "🌙", title: "Halal Certified",      desc: "Tersertifikasi halal MUI. Aman, nyaman, dan sesuai nilai untuk seluruh wanita Indonesia." },
    { icon: "🔬", title: "Dermatologist Tested", desc: "Diuji klinis oleh dokter kulit untuk keamanan di semua jenis kulit tropis." },
    { icon: "🌿", title: "Eco-Friendly",         desc: "Kemasan ramah lingkungan dengan bahan-bahan bertanggung jawab terhadap bumi." },
    { icon: "💛", title: "Harga Terjangkau",     desc: "Kualitas premium di harga bersahabat. Wardah hadir untuk semua kalangan." },
  ];

  const marqueeItems = ["Halal MUI Certified","Dermatologist Tested","No Harmful Chemicals","Cruelty Free","Made for Indonesian Skin","30+ Years of Trust","No. 1 Suncare Indonesia","Inspiring Beauty"];

  const imgFallbacks = [
    "https://images.unsplash.com/photo-1631390941689-cc90a21da4ec?w=400&q=80",
    "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&q=80",
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80",
    "https://images.unsplash.com/photo-1617897903246-719242758050?w=400&q=80",
  ];

  const navScrolled = scrollY > 60;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600;1,700&family=Syne:wght@400;500;600;700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --rose:#C0446A; --rose-mid:#9B2047; --rose-dark:#6B0F2E;
          --cream:#FBF6F0; --cream-deep:#F3EBE1;
          --ink:#150C10; --muted:#7A5F6A;
        }
        html { scroll-behavior: smooth; }
        body { font-family:'Syne',sans-serif; background:var(--cream); color:var(--ink); overflow-x:hidden; cursor:none; }

        /* ── Custom Cursor ── */
        .cursor      { position:fixed; width:10px; height:10px; background:var(--rose); border-radius:50%; pointer-events:none; z-index:9999; transform:translate(-50%,-50%); mix-blend-mode:multiply; }
        .cursor-ring { position:fixed; width:36px; height:36px; border:1.5px solid var(--rose); border-radius:50%; pointer-events:none; z-index:9998; transform:translate(-50%,-50%); opacity:.5; transition:left .08s ease-out,top .08s ease-out; }

        /* ── Scroll Animation Base ── */
        /* Elements start hidden; JS adds .in-view to trigger */
        .reveal           { opacity:0; transform:translateY(48px); transition:opacity .75s cubic-bezier(.16,1,.3,1), transform .75s cubic-bezier(.16,1,.3,1); }
        .reveal.in-view   { opacity:1; transform:translateY(0); }

        .reveal-left      { opacity:0; transform:translateX(-60px); transition:opacity .8s cubic-bezier(.16,1,.3,1), transform .8s cubic-bezier(.16,1,.3,1); }
        .reveal-left.in-view { opacity:1; transform:translateX(0); }

        .reveal-right     { opacity:0; transform:translateX(60px); transition:opacity .8s cubic-bezier(.16,1,.3,1), transform .8s cubic-bezier(.16,1,.3,1); }
        .reveal-right.in-view { opacity:1; transform:translateX(0); }

        .reveal-scale     { opacity:0; transform:scale(.92); transition:opacity .8s cubic-bezier(.16,1,.3,1), transform .8s cubic-bezier(.16,1,.3,1); }
        .reveal-scale.in-view { opacity:1; transform:scale(1); }

        /* Stagger delays for child elements */
        .stagger > *:nth-child(1) { transition-delay:.05s; }
        .stagger > *:nth-child(2) { transition-delay:.15s; }
        .stagger > *:nth-child(3) { transition-delay:.25s; }
        .stagger > *:nth-child(4) { transition-delay:.35s; }
        .stagger > *:nth-child(5) { transition-delay:.45s; }

        /* Line reveal — grows width from 0 */
        .reveal-line      { display:block; width:0; height:1px; background:var(--rose); transition:width .9s cubic-bezier(.16,1,.3,1); }
        .in-view .reveal-line { width:100%; }

        /* ── Nav ── */
        .nav { position:fixed; top:0; left:0; right:0; z-index:100; display:flex; align-items:center; justify-content:space-between; padding:2rem 4rem; transition:all .5s cubic-bezier(.16,1,.3,1); }
        .nav.scrolled { background:rgba(251,246,240,.95); backdrop-filter:blur(20px); padding:1.2rem 4rem; box-shadow:0 1px 0 rgba(0,0,0,.05); }
        .nav-logo { font-family:'Cormorant Garamond',serif; font-size:2rem; font-weight:700; color:white; letter-spacing:.05em; transition:color .5s; }
        .nav.scrolled .nav-logo { color:var(--rose-dark); }
        .nav-links { display:flex; gap:2.5rem; list-style:none; align-items:center; }
        .nav-links a { font-size:.68rem; font-weight:700; letter-spacing:.18em; text-transform:uppercase; color:rgba(255,255,255,.8); text-decoration:none; position:relative; transition:color .2s; }
        .nav.scrolled .nav-links a { color:var(--ink); }
        .nav-links a::after { content:''; position:absolute; bottom:-3px; left:0; width:0; height:1px; background:var(--rose); transition:width .3s; }
        .nav-links a:hover::after { width:100%; }
        .nav-links a:hover { color:var(--rose)!important; }
        .nav-cta { background:white!important; color:var(--rose-dark)!important; padding:.6rem 1.6rem!important; border-radius:2px!important; }
        .nav.scrolled .nav-cta { background:var(--rose-dark)!important; color:white!important; }
        .nav-cta::after { display:none!important; }
        .nav-menu-btn { display:none; background:none; border:none; cursor:pointer; color:white; font-size:1.5rem; }
        .nav.scrolled .nav-menu-btn { color:var(--ink); }

        /* ── Hero ── */
        .hero { min-height:100vh; position:relative; overflow:hidden; display:flex; align-items:flex-end; }
        .hero-bg { position:absolute; inset:0; background-image:url('https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1600&q=85&auto=format'); background-size:cover; background-position:center 20%; transform:scale(1.05); animation:heroZoom 12s ease-out forwards; }
        @keyframes heroZoom { from{transform:scale(1.05);} to{transform:scale(1);} }
        .hero-overlay { position:absolute; inset:0; background:linear-gradient(to top, rgba(10,3,7,.92) 0%, rgba(10,3,7,.5) 40%, rgba(10,3,7,.1) 70%, transparent 100%); }
        .hero-content { position:relative; z-index:2; padding:0 4rem 5rem; width:100%; display:grid; grid-template-columns:1fr 1fr; align-items:flex-end; gap:4rem; }
        .hero-eyebrow { display:inline-flex; align-items:center; gap:.8rem; font-size:.65rem; font-weight:700; letter-spacing:.25em; text-transform:uppercase; color:var(--rose); margin-bottom:1.5rem; opacity:0; animation:fadeUp .8s ease forwards .3s; }
        .hero-eyebrow-line { width:2rem; height:1px; background:var(--rose); }
        .hero-title { font-family:'Cormorant Garamond',serif; font-size:clamp(3.5rem,7vw,8rem); font-weight:700; line-height:.95; color:white; margin-bottom:1.5rem; opacity:0; animation:fadeUp .8s ease forwards .5s; }
        .hero-title em { font-style:italic; font-weight:300; color:rgba(247,214,224,.85); display:block; }
        .hero-desc { font-size:.9rem; color:rgba(255,255,255,.55); max-width:400px; line-height:1.8; margin-bottom:2.5rem; opacity:0; animation:fadeUp .8s ease forwards .7s; }
        .hero-actions { display:flex; gap:1rem; align-items:center; opacity:0; animation:fadeUp .8s ease forwards .9s; }
        .hero-right { display:flex; flex-direction:column; align-items:flex-end; gap:1rem; opacity:0; animation:fadeUp .8s ease forwards .6s; }
        .hero-badge   { background:rgba(255,255,255,.1); backdrop-filter:blur(12px); border:1px solid rgba(255,255,255,.15); color:white; padding:.9rem 1.4rem; border-radius:4px; font-size:.72rem; font-weight:700; display:flex; align-items:center; gap:.6rem; animation:badgeFloat 4s ease-in-out infinite; }
        .hero-badge-2 { background:var(--rose); color:white; padding:.9rem 1.4rem; border-radius:4px; font-size:.72rem; font-weight:700; display:flex; align-items:center; gap:.6rem; animation:badgeFloat 4s ease-in-out infinite 2s; }
        @keyframes badgeFloat { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-8px);} }
        .hero-scroll { position:absolute; bottom:2rem; left:50%; transform:translateX(-50%); z-index:2; display:flex; flex-direction:column; align-items:center; gap:.5rem; font-size:.55rem; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:rgba(255,255,255,.35); animation:scrollHint 2s ease-in-out infinite; }
        .hero-scroll-line { width:1px; height:36px; background:linear-gradient(to bottom, var(--rose), transparent); }
        @keyframes scrollHint { 0%,100%{transform:translateX(-50%) translateY(0);opacity:1;} 50%{transform:translateX(-50%) translateY(6px);opacity:.5;} }

        /* ── Marquee ── */
        .marquee-section { overflow:hidden; background:var(--rose-dark); padding:.9rem 0; }
        .marquee-track { display:flex; animation:marquee 28s linear infinite; width:max-content; }
        @keyframes marquee { from{transform:translateX(0);} to{transform:translateX(-50%);} }
        .marquee-item { display:flex; align-items:center; gap:2rem; font-size:.62rem; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:rgba(255,255,255,.65); white-space:nowrap; padding:0 3rem; }
        .marquee-diamond { width:4px; height:4px; background:rgba(255,255,255,.3); transform:rotate(45deg); flex-shrink:0; }

        /* ── Stats ── */
        .stats-section { display:grid; grid-template-columns:repeat(4,1fr); }
        .stat-item { padding:3.5rem 2rem; text-align:center; border-right:1px solid rgba(0,0,0,.06); position:relative; overflow:hidden; transition:background .3s; }
        .stat-item::after { content:''; position:absolute; bottom:0; left:50%; transform:translateX(-50%); width:0; height:2px; background:var(--rose); transition:width .4s cubic-bezier(.16,1,.3,1); }
        .stat-item:hover::after { width:40%; }
        .stat-item:hover { background:white; }
        .stat-item:last-child { border-right:none; }
        .stat-value { font-family:'Cormorant Garamond',serif; font-size:3.8rem; font-weight:700; color:var(--rose-dark); line-height:1; margin-bottom:.5rem; }
        .stat-label { font-size:.6rem; font-weight:700; letter-spacing:.18em; text-transform:uppercase; color:var(--muted); }

        /* Stat number count-up animation — just the entrance */
        .stat-item.reveal { transform:translateY(40px) scale(.95); }
        .stat-item.reveal.in-view { transform:translateY(0) scale(1); }

        /* ── Showcase ── */
        .showcase-section { display:grid; grid-template-columns:1fr 1fr; min-height:100vh; }
        .showcase-left { position:relative; overflow:hidden; }
        .showcase-left img { width:100%; height:100%; object-fit:cover; filter:brightness(.75); transition:filter .5s, transform .8s cubic-bezier(.16,1,.3,1); }
        .showcase-left:hover img { filter:brightness(.88); transform:scale(1.03); }
        .showcase-overlay { position:absolute; inset:0; background:linear-gradient(to top, rgba(10,3,7,.88) 0%, rgba(10,3,7,.2) 55%, transparent 100%); display:flex; flex-direction:column; justify-content:flex-end; padding:3rem; }
        .showcase-tag  { font-size:.58rem; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--rose); margin-bottom:.6rem; }
        .showcase-name { font-family:'Cormorant Garamond',serif; font-size:2.5rem; font-weight:700; color:white; line-height:1.05; margin-bottom:.7rem; }
        .showcase-desc { font-size:.8rem; color:rgba(255,255,255,.5); line-height:1.6; margin-bottom:1.2rem; max-width:320px; }
        .showcase-link { font-size:.62rem; font-weight:700; letter-spacing:.18em; text-transform:uppercase; color:white; text-decoration:none; display:inline-flex; align-items:center; gap:.5rem; border-bottom:1px solid rgba(255,255,255,.3); padding-bottom:.15rem; transition:gap .2s, color .2s; width:fit-content; }
        .showcase-link:hover { gap:.9rem; color:var(--rose); border-color:var(--rose); }
        .showcase-right { display:grid; grid-template-rows:1fr 1fr; }
        .showcase-cell { position:relative; overflow:hidden; border-left:1.5px solid rgba(255,255,255,.04); border-top:1.5px solid rgba(255,255,255,.04); }
        .showcase-cell:first-child { border-top:none; }
        .showcase-cell img { width:100%; height:100%; object-fit:cover; filter:brightness(.7); transition:filter .5s, transform .8s cubic-bezier(.16,1,.3,1); }
        .showcase-cell:hover img { filter:brightness(.88); transform:scale(1.04); }
        .showcase-cell-overlay { position:absolute; inset:0; background:linear-gradient(to top, rgba(10,3,7,.85) 0%, transparent 55%); display:flex; flex-direction:column; justify-content:flex-end; padding:2rem 2.5rem; }

        /* Showcase image clip reveal */
        .clip-reveal { clip-path:inset(100% 0 0 0); transition:clip-path .9s cubic-bezier(.16,1,.3,1); }
        .in-view .clip-reveal { clip-path:inset(0% 0 0 0); }
        .showcase-cell:nth-child(2) .clip-reveal { transition-delay:.2s; }

        /* ── Statement ── */
        .statement-section { padding:10rem 4rem; background:var(--ink); position:relative; overflow:hidden; }
        .statement-section::before { content:'"'; position:absolute; top:-5rem; left:1rem; font-family:'Cormorant Garamond',serif; font-size:35rem; color:rgba(192,68,106,.04); line-height:1; pointer-events:none; user-select:none; }
        .s-inner { max-width:1000px; position:relative; z-index:1; }
        .s-label { font-size:.62rem; font-weight:700; letter-spacing:.25em; text-transform:uppercase; color:var(--rose); margin-bottom:2rem; display:flex; align-items:center; gap:1rem; }
        .s-label::after { content:''; height:1px; width:3rem; background:var(--rose); }
        .s-quote { font-family:'Cormorant Garamond',serif; font-size:clamp(2.5rem,5vw,5rem); font-weight:400; line-height:1.2; color:white; }
        .s-quote em { font-style:italic; color:rgba(247,214,224,.8); }
        .s-author { margin-top:2.5rem; font-size:.62rem; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:rgba(255,255,255,.25); }

        /* Word-by-word fade for quote */
        .word-reveal span { display:inline-block; opacity:0; transform:translateY(20px); transition:opacity .5s ease, transform .5s ease; }
        .in-view .word-reveal span { opacity:1; transform:translateY(0); }

        /* ── Products ── */
        .products-section { padding:8rem 4rem; }
        .section-header { display:grid; grid-template-columns:1fr auto; align-items:flex-end; margin-bottom:4rem; gap:2rem; }
        .section-eyebrow { font-size:.62rem; font-weight:700; letter-spacing:.25em; text-transform:uppercase; color:var(--rose); margin-bottom:1rem; display:flex; align-items:center; gap:1rem; }
        .section-eyebrow::before { content:''; height:1px; width:2rem; background:var(--rose); }
        .section-title { font-family:'Cormorant Garamond',serif; font-size:clamp(2.5rem,4.5vw,4rem); font-weight:700; line-height:1.0; color:var(--ink); }
        .section-title em { font-style:italic; font-weight:300; color:var(--muted); }
        .section-link { font-size:.62rem; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--rose-dark); text-decoration:none; display:inline-flex; align-items:center; gap:.5rem; border-bottom:1px solid var(--rose-dark); padding-bottom:.15rem; transition:gap .2s, color .2s; }
        .section-link:hover { gap:.9rem; color:var(--rose); border-color:var(--rose); }
        .products-grid { display:grid; grid-template-columns:1fr 1fr; gap:1.5px; background:rgba(0,0,0,.06); border:1.5px solid rgba(0,0,0,.06); }
        .product-card { background:white; display:grid; grid-template-columns:1fr 1fr; min-height:340px; overflow:hidden; cursor:none; transition:background .3s; }
        .product-card:hover { background:#FDFAF8; }
        .product-card:hover .p-img img { transform:scale(1.06); }
        .product-card:hover .p-hover-bar { width:100%; }
        .p-img { position:relative; overflow:hidden; }
        .p-img img { width:100%; height:100%; object-fit:contain; padding:1.5rem; transition:transform .5s cubic-bezier(.16,1,.3,1); }
        .p-tag   { position:absolute; top:.9rem; left:.9rem; font-size:.55rem; font-weight:700; letter-spacing:.15em; text-transform:uppercase; color:var(--muted); background:white; padding:.3rem .7rem; box-shadow:0 2px 8px rgba(0,0,0,.06); }
        .p-badge { position:absolute; bottom:.9rem; left:.9rem; font-size:.55rem; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:white; background:var(--rose-dark); padding:.3rem .8rem; }
        .p-body { padding:2rem 1.8rem; display:flex; flex-direction:column; justify-content:center; position:relative; }
        .p-hover-bar { position:absolute; top:0; left:0; height:2px; width:0; background:var(--rose); transition:width .5s cubic-bezier(.16,1,.3,1); }
        .p-line  { font-size:.58rem; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--rose); margin-bottom:.7rem; }
        .p-name  { font-family:'Cormorant Garamond',serif; font-size:1.6rem; font-weight:700; color:var(--ink); margin-bottom:.8rem; line-height:1.1; }
        .p-desc  { font-size:.77rem; color:var(--muted); line-height:1.7; margin-bottom:1rem; }
        .p-price { font-size:.82rem; font-weight:700; color:var(--rose-dark); margin-bottom:1rem; }
        .p-cta   { display:inline-flex; align-items:center; gap:.4rem; font-size:.6rem; font-weight:700; letter-spacing:.18em; text-transform:uppercase; color:var(--rose-dark); text-decoration:none; transition:gap .2s; border-bottom:1px solid var(--rose-dark); padding-bottom:.1rem; width:fit-content; }
        .p-cta:hover { gap:.8rem; color:var(--rose); border-color:var(--rose); }

        /* Product card stagger */
        .products-grid .product-card:nth-child(1) { transition-delay:.05s; }
        .products-grid .product-card:nth-child(2) { transition-delay:.15s; }
        .products-grid .product-card:nth-child(3) { transition-delay:.1s; }
        .products-grid .product-card:nth-child(4) { transition-delay:.2s; }

        /* ── Why ── */
        .why-section { padding:8rem 4rem; background:var(--ink); display:grid; grid-template-columns:1fr 1fr; gap:6rem; align-items:center; border-top:1px solid rgba(255,255,255,.05); }
        .why-title { font-family:'Cormorant Garamond',serif; font-size:clamp(2.5rem,4vw,4rem); font-weight:700; color:white; line-height:1.0; margin-bottom:1.5rem; }
        .why-title em { font-style:italic; font-weight:300; color:rgba(255,255,255,.3); }
        .why-desc { font-size:.88rem; color:rgba(255,255,255,.4); line-height:1.85; margin-bottom:2.5rem; }
        .btn-outline-light { background:transparent; color:white; border:1px solid rgba(255,255,255,.25); padding:.9rem 2rem; border-radius:2px; font-size:.65rem; font-weight:700; letter-spacing:.18em; text-transform:uppercase; cursor:none; display:inline-block; text-decoration:none; transition:all .3s; }
        .btn-outline-light:hover { background:white; color:var(--rose-dark); border-color:white; }
        .why-cards { display:grid; grid-template-columns:1fr 1fr; gap:1px; background:rgba(255,255,255,.05); }
        .why-card { background:rgba(255,255,255,.02); padding:2rem; border-bottom:2px solid transparent; transition:background .3s, border-color .3s; }
        .why-card:hover { background:rgba(192,68,106,.08); border-color:var(--rose); }
        .why-icon { width:44px; height:44px; border-radius:2px; background:rgba(192,68,106,.12); display:flex; align-items:center; justify-content:center; font-size:1.3rem; margin-bottom:1rem; }
        .why-card-title { font-size:.82rem; font-weight:700; color:white; margin-bottom:.5rem; }
        .why-card-desc  { font-size:.75rem; color:rgba(255,255,255,.35); line-height:1.6; }

        /* Why cards stagger */
        .why-cards .why-card:nth-child(1) { transition-delay:.0s; }
        .why-cards .why-card:nth-child(2) { transition-delay:.1s; }
        .why-cards .why-card:nth-child(3) { transition-delay:.2s; }
        .why-cards .why-card:nth-child(4) { transition-delay:.3s; }

        /* ── Testimonials ── */
        .testi-section { padding:8rem 4rem; background:var(--cream-deep); position:relative; overflow:hidden; }
        .testi-section::before { content:'"'; position:absolute; top:-3rem; left:1.5rem; font-family:'Cormorant Garamond',serif; font-size:22rem; color:rgba(192,68,106,.05); line-height:1; pointer-events:none; user-select:none; }
        .testi-grid { display:grid; grid-template-columns:220px 1fr; gap:6rem; align-items:center; position:relative; z-index:1; }
        .testi-nav { display:flex; flex-direction:column; }
        .t-btn { background:none; border:none; cursor:none; text-align:left; padding:1.2rem 0 1.2rem 1rem; border-bottom:1px solid rgba(0,0,0,.07); border-left:2px solid transparent; transition:all .3s; }
        .t-btn.active { border-left-color:var(--rose); }
        .t-name { font-size:.62rem; font-weight:700; letter-spacing:.15em; text-transform:uppercase; color:var(--muted); transition:color .3s; }
        .t-btn.active .t-name { color:var(--rose-dark); }
        .t-role { font-size:.68rem; color:var(--muted); margin-top:.15rem; opacity:.55; }
        .t-stars { display:flex; gap:.25rem; color:var(--rose); font-size:.75rem; margin-bottom:1.2rem; }
        .t-quote { font-family:'Cormorant Garamond',serif; font-size:clamp(1.8rem,3vw,3rem); font-weight:400; font-style:italic; color:var(--ink); line-height:1.3; margin-bottom:1.8rem; transition:opacity .4s ease, transform .4s ease; }
        .t-attr { font-size:.62rem; font-weight:700; letter-spacing:.18em; text-transform:uppercase; color:var(--muted); }

        /* ── Story ── */
        .story-section { display:grid; grid-template-columns:1fr 1fr; min-height:85vh; }
        .story-photo { position:relative; overflow:hidden; }
        .story-photo img { width:100%; height:100%; object-fit:cover; filter:brightness(.8); transition:filter .5s, transform .8s cubic-bezier(.16,1,.3,1); }
        .story-photo:hover img { filter:brightness(.9); transform:scale(1.03); }
        .story-content { background:var(--rose-dark); padding:7rem 4rem; display:flex; flex-direction:column; justify-content:center; position:relative; overflow:hidden; }
        .story-content::after { content:'1995'; position:absolute; bottom:-3rem; right:-1rem; font-family:'Cormorant Garamond',serif; font-size:14rem; font-weight:700; color:rgba(255,255,255,.04); line-height:1; }
        .story-eyebrow { font-size:.6rem; font-weight:700; letter-spacing:.25em; text-transform:uppercase; color:rgba(255,255,255,.4); margin-bottom:1.5rem; }
        .story-title { font-family:'Cormorant Garamond',serif; font-size:clamp(2.5rem,4vw,4.5rem); font-weight:700; color:white; line-height:1.05; margin-bottom:1.5rem; }
        .story-body { font-size:.84rem; color:rgba(255,255,255,.5); line-height:1.9; margin-bottom:2.5rem; max-width:380px; }
        .story-nums { display:flex; gap:3rem; margin-bottom:2.5rem; flex-wrap:wrap; }
        .story-num-val   { font-family:'Cormorant Garamond',serif; font-size:2.8rem; font-weight:700; color:white; line-height:1; }
        .story-num-label { font-size:.6rem; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:rgba(255,255,255,.3); margin-top:.3rem; }

        /* Story numbers pop */
        .story-nums .reveal { transform:translateY(30px) scale(.9); }
        .story-nums .reveal.in-view { transform:translateY(0) scale(1); }
        .story-nums .reveal:nth-child(1) { transition-delay:.05s; }
        .story-nums .reveal:nth-child(2) { transition-delay:.15s; }
        .story-nums .reveal:nth-child(3) { transition-delay:.25s; }

        /* ── CTA ── */
        .cta-section { padding:12rem 4rem; text-align:center; position:relative; overflow:hidden; }
        .cta-section::before { content:''; position:absolute; inset:0; background:radial-gradient(ellipse at 50% 60%, rgba(192,68,106,.07), transparent 65%); }
        .cta-pre { font-size:.6rem; font-weight:700; letter-spacing:.25em; text-transform:uppercase; color:var(--rose); margin-bottom:1.5rem; display:flex; align-items:center; justify-content:center; gap:1rem; }
        .cta-pre::before,.cta-pre::after { content:''; height:1px; width:3rem; background:var(--rose); }
        .cta-title { font-family:'Cormorant Garamond',serif; font-size:clamp(3.5rem,7vw,8rem); font-weight:700; line-height:.95; color:var(--ink); margin-bottom:1.5rem; position:relative; z-index:1; }
        .cta-title em { font-style:italic; color:var(--rose); display:block; }
        .cta-sub { font-size:.9rem; color:var(--muted); margin-bottom:3.5rem; position:relative; z-index:1; }
        .cta-actions { display:flex; gap:1.2rem; justify-content:center; position:relative; z-index:1; }
        .btn-primary { background:var(--rose); color:white; padding:1rem 2.5rem; border-radius:2px; font-size:.68rem; font-weight:700; letter-spacing:.18em; text-transform:uppercase; border:none; cursor:none; text-decoration:none; display:inline-block; transition:all .3s; }
        .btn-primary:hover { background:white; color:var(--rose-dark); transform:translateY(-3px); box-shadow:0 12px 32px rgba(0,0,0,.3); }
        .btn-ghost-white { color:rgba(255,255,255,.65); font-size:.68rem; font-weight:700; letter-spacing:.18em; text-decoration:none; text-transform:uppercase; display:inline-flex; align-items:center; gap:.6rem; transition:gap .25s, color .25s; border-bottom:1px solid rgba(255,255,255,.2); padding-bottom:.15rem; }
        .btn-ghost-white:hover { gap:1rem; color:white; border-color:white; }
        .btn-outline-dark { background:transparent; color:var(--rose-dark); border:1.5px solid var(--rose-dark); padding:1rem 2.5rem; border-radius:2px; font-size:.68rem; font-weight:700; letter-spacing:.18em; text-transform:uppercase; cursor:none; transition:all .3s; }
        .btn-outline-dark:hover { background:var(--rose-dark); color:white; }

        /* ── Footer ── */
        .footer { background:var(--ink); color:white; padding:5rem 4rem 2.5rem; }
        .footer-top { display:grid; grid-template-columns:2fr 1fr 1fr 1fr; gap:4rem; margin-bottom:4rem; padding-bottom:4rem; border-bottom:1px solid rgba(255,255,255,.07); }
        .footer-brand { font-family:'Cormorant Garamond',serif; font-size:2.5rem; font-weight:700; color:white; margin-bottom:.8rem; }
        .footer-tagline { font-size:.58rem; font-weight:700; letter-spacing:.2em; text-transform:uppercase; color:var(--rose); margin-bottom:1rem; }
        .footer-desc { font-size:.8rem; color:rgba(255,255,255,.35); line-height:1.8; max-width:240px; margin-bottom:2rem; }
        .footer-socials { display:flex; gap:.7rem; }
        .footer-social { width:36px; height:36px; border:1px solid rgba(255,255,255,.1); display:flex; align-items:center; justify-content:center; font-size:.68rem; font-weight:700; color:rgba(255,255,255,.35); text-decoration:none; text-transform:uppercase; transition:all .2s; }
        .footer-social:hover { border-color:var(--rose); color:var(--rose); }
        .footer-col-title { font-size:.58rem; font-weight:700; letter-spacing:.22em; text-transform:uppercase; color:var(--rose); margin-bottom:1.5rem; }
        .footer-col ul { list-style:none; }
        .footer-col ul li { margin-bottom:.7rem; }
        .footer-col ul li a { font-size:.8rem; color:rgba(255,255,255,.38); text-decoration:none; transition:color .2s; }
        .footer-col ul li a:hover { color:white; }
        .footer-bottom { display:flex; align-items:center; justify-content:space-between; font-size:.68rem; color:rgba(255,255,255,.2); }
        .footer-bottom-links { display:flex; gap:2rem; }
        .footer-bottom-links a { color:rgba(255,255,255,.2); text-decoration:none; font-size:.68rem; transition:color .2s; }
        .footer-bottom-links a:hover { color:rgba(255,255,255,.5); }

        /* Footer columns stagger */
        .footer-top .reveal:nth-child(1) { transition-delay:.0s; }
        .footer-top .reveal:nth-child(2) { transition-delay:.1s; }
        .footer-top .reveal:nth-child(3) { transition-delay:.2s; }
        .footer-top .reveal:nth-child(4) { transition-delay:.3s; }

        /* ── Keyframes ── */
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px);} to{opacity:1;transform:translateY(0);} }

        /* ── Mobile ── */
        @media (max-width:900px) {
          .cursor,.cursor-ring{display:none;} body{cursor:auto;} *{cursor:auto!important;}
          .nav{padding:1.2rem 1.5rem;} .nav.scrolled{padding:.8rem 1.5rem;}
          .nav-links{display:none;} .nav-menu-btn{display:block;}
          .hero-content{grid-template-columns:1fr;padding:0 1.5rem 4rem;gap:2rem;}
          .hero-right{flex-direction:row;align-items:flex-start;}
          .stats-section{grid-template-columns:1fr 1fr;}
          .stat-item:nth-child(2){border-right:none;}
          .stat-item:nth-child(1),.stat-item:nth-child(2){border-bottom:1px solid rgba(0,0,0,.06);}
          .showcase-section{grid-template-columns:1fr;}
          .showcase-left{min-height:70vw;}
          .showcase-right{grid-template-columns:1fr 1fr;grid-template-rows:auto;}
          .showcase-cell{min-height:50vw;}
          .products-section{padding:5rem 1.5rem;}
          .section-header{grid-template-columns:1fr;gap:1rem;}
          .products-grid{grid-template-columns:1fr;}
          .product-card{grid-template-columns:1fr;min-height:auto;}
          .p-img{min-height:220px;}
          .statement-section{padding:5rem 1.5rem;} .s-quote{font-size:2rem;}
          .why-section{grid-template-columns:1fr;padding:5rem 1.5rem;gap:3rem;}
          .why-cards{grid-template-columns:1fr;}
          .testi-section{padding:5rem 1.5rem;}
          .testi-grid{grid-template-columns:1fr;gap:2.5rem;}
          .testi-nav{flex-direction:row;overflow-x:auto;}
          .t-btn{flex-shrink:0;border-left:none;border-bottom:2px solid transparent;padding-left:0;padding-right:1.2rem;}
          .t-btn.active{border-bottom-color:var(--rose);border-left:none;}
          .story-section{grid-template-columns:1fr;}
          .story-photo{min-height:55vw;}
          .story-content{padding:5rem 1.5rem;}
          .story-nums{gap:2rem;}
          .cta-section{padding:6rem 1.5rem;}
          .cta-actions{flex-direction:column;align-items:center;}
          .footer{padding:4rem 1.5rem 2rem;}
          .footer-top{grid-template-columns:1fr 1fr;gap:2rem;}
          .footer-bottom{flex-direction:column;gap:1rem;text-align:center;}
          .footer-bottom-links{flex-wrap:wrap;justify-content:center;}
        }
        @media (max-width:500px) {
          .footer-top{grid-template-columns:1fr;}
          .why-cards{grid-template-columns:1fr 1fr;}
          .showcase-right{grid-template-columns:1fr;}
        }
      `}</style>

      {/* ── Custom Cursor ── */}
      <div className="cursor"      style={{ left: cursorPos.x, top: cursorPos.y }} />
      <div className="cursor-ring" style={{ left: cursorPos.x, top: cursorPos.y }} />

      {/* ── NAV ── */}
      <nav className={`nav ${navScrolled ? "scrolled" : ""}`}>
        <div className="nav-logo">Wardah</div>
        <ul className="nav-links">
          <li><a href="#products">Produk</a></li>
          <li><a href="#story">Our Story</a></li>
          <li><a href="#why">Keunggulan</a></li>
          <li><a href="#contact" className="nav-cta">Shop Now</a></li>
        </ul>
        <button className="nav-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* ── HERO — full bleed, animates on load ── */}
      <section className="hero" id="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div>
            <div className="hero-eyebrow"><span className="hero-eyebrow-line" />Halal Beauty Since 1995</div>
            <h1 className="hero-title">Kecantikan<em>Dari Hati,</em>Untuk Dunia.</h1>
            <p className="hero-desc">Wardah — pelopor kosmetik halal Indonesia. Diformulasikan dengan bahan terbaik yang aman, halal, dan teruji klinis untuk merayakan kecantikan alami wanita Indonesia.</p>
            <div className="hero-actions">
              <a href="#products" className="btn-primary">Jelajahi Produk</a>
              <a href="#story" className="btn-ghost-white">Our Story →</a>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-badge">✅ Halal MUI Certified</div>
            <div className="hero-badge-2">⭐ No. 1 Indonesia</div>
          </div>
        </div>
        <div className="hero-scroll"><div className="hero-scroll-line" />Scroll</div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="marquee-section">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((text, i) => (
            <span key={i} className="marquee-item">{text}<span className="marquee-diamond" /></span>
          ))}
        </div>
      </div>

      {/* ── STATS — fade-up stagger ── */}
      <div
        className="stats-section"
        ref={statsRef.ref as React.RefObject<HTMLDivElement>}
      >
        {[
          { value: "30+",  label: "Tahun Berinovasi" },
          { value: "100%", label: "Bahan Halal" },
          { value: "40M+", label: "Wanita Percaya" },
          { value: "300+", label: "Varian Produk" },
        ].map((s, i) => (
          <div
            key={i}
            className={`stat-item reveal ${statsRef.visible ? "in-view" : ""}`}
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── SHOWCASE — clip reveal on photo, slide up on text ── */}
      <section
        className="showcase-section"
        ref={showcaseRef.ref as React.RefObject<HTMLElement>}
      >
        {/* Big left panel */}
        <div className={`showcase-left reveal-scale ${showcaseRef.visible ? "in-view" : ""}`}>
          <img
            className="clip-reveal"
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=85&auto=format"
            alt="Wardah lifestyle"
          />
          <div className="showcase-overlay">
            <div className={`showcase-tag reveal ${showcaseRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".3s" }}>Inspiring Beauty</div>
            <div className={`showcase-name reveal ${showcaseRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".42s" }}>Cantik dari<br />Dalam & Luar</div>
            <div className={`showcase-desc reveal ${showcaseRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".54s" }}>Wardah percaya kecantikan sejati lahir dari kepercayaan diri dan nilai-nilai luhur setiap wanita.</div>
            <a href="#story" className={`showcase-link reveal ${showcaseRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".66s" }}>Baca Cerita Kami →</a>
          </div>
        </div>

        {/* Right 2 cells */}
        <div className="showcase-right">
          <div className={`showcase-cell reveal ${showcaseRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".15s" }}>
            <img className="clip-reveal" src="https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=700&q=80&auto=format" alt="Skincare" />
            <div className="showcase-cell-overlay">
              <div className="showcase-tag">Skincare</div>
              <div className="showcase-name" style={{ fontSize: "1.6rem" }}>UV Shield Series</div>
              <a href="#products" className="showcase-link">Shop Now →</a>
            </div>
          </div>
          <div className={`showcase-cell reveal ${showcaseRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".25s" }}>
            <img className="clip-reveal" src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=900&q=85https://www.wardahbeauty.com/assets/images/rev/img_banner_pcp_make-up.jpg" alt="Makeup" />
            <div className="showcase-cell-overlay">
              <div className="showcase-tag">Makeup</div>
              <div className="showcase-name" style={{ fontSize: "1.6rem" }}>Matte Lip Cream</div>
              <a href="#products" className="showcase-link">Shop Now →</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATEMENT — slide up quote + line grow ── */}
      <section
        className="statement-section"
        ref={statementRef.ref as React.RefObject<HTMLElement>}
      >
        <div className="s-inner">
          <div className={`s-label reveal ${statementRef.visible ? "in-view" : ""}`}>Philosophy</div>
          <blockquote className={`s-quote reveal ${statementRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".15s" }}>
            "Kecantikan bukan soal tampil sempurna — ini tentang{" "}
            <em>merayakan dirimu</em>{" "}dengan tulus, penuh keyakinan, dan dari hati."
          </blockquote>
          <div className={`s-author reveal ${statementRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".3s" }}>
            — Nurhayati Subakat, Pendiri Wardah · 1995
          </div>
        </div>
      </section>

      {/* ── PRODUCTS — staggered cards ── */}
      <section
        className="products-section"
        id="products"
        ref={productsRef.ref as React.RefObject<HTMLElement>}
      >
        <div className={`section-header reveal ${productsRef.visible ? "in-view" : ""}`}>
          <div>
            <div className="section-eyebrow">Our Collection</div>
            <h2 className="section-title">Produk <em>Unggulan</em><br />Wardah</h2>
          </div>
          <a href="https://www.wardahbeauty.com/en/product/list/all" target="_blank" rel="noopener noreferrer" className="section-link">Lihat Semua →</a>
        </div>

        <div className="products-grid">
          {products.map((p, i) => (
            <div
              key={i}
              className={`product-card reveal ${productsRef.visible ? "in-view" : ""}`}
              style={{ transitionDelay: `${0.1 + i * 0.1}s` }}
            >
              <div className="p-img" style={{ background: p.color }}>
                <span className="p-tag">{p.tag}</span>
                <img
                  src={p.img}
                  alt={p.name}
                  onError={(e) => { (e.target as HTMLImageElement).src = imgFallbacks[i] ?? imgFallbacks[0]; }}
                />
                <span className="p-badge">{p.badge}</span>
              </div>
              <div className="p-body">
                <div className="p-hover-bar" />
                <div className="p-line">{p.line}</div>
                <div className="p-name">{p.name}</div>
                <p className="p-desc">{p.desc}</p>
                <div className="p-price">{p.price}</div>
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="p-cta">Beli Sekarang →</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY WARDAH — left slide + right stagger cards ── */}
      <section
        className="why-section"
        id="why"
        ref={whyRef.ref as React.RefObject<HTMLElement>}
      >
        <div className={`reveal-left ${whyRef.visible ? "in-view" : ""}`}>
          <div className="section-eyebrow">Why Wardah</div>
          <h2 className="why-title">Dipercaya Jutaan<br /><em>Wanita Indonesia</em></h2>
          <p className="why-desc">Lebih dari sekadar kosmetik — Wardah adalah pilihan gaya hidup yang selaras dengan nilai, keamanan, dan kecantikan alami yang sesungguhnya.</p>
          <a href="https://www.wardahbeauty.com" target="_blank" rel="noopener noreferrer" className="btn-outline-light">Tentang Wardah</a>
        </div>
        <div className="why-cards">
          {whyCards.map((w, i) => (
            <div
              key={i}
              className={`why-card reveal ${whyRef.visible ? "in-view" : ""}`}
              style={{ transitionDelay: `${0.1 + i * 0.12}s` }}
            >
              <div className="why-icon">{w.icon}</div>
              <div className="why-card-title">{w.title}</div>
              <div className="why-card-desc">{w.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS — fade in whole block ── */}
      <section
        className="testi-section"
        ref={testiRef.ref as React.RefObject<HTMLElement>}
      >
        <div className={`section-eyebrow reveal ${testiRef.visible ? "in-view" : ""}`} style={{ marginBottom: "3rem" }}>Kata Mereka</div>
        <div className="testi-grid">
          <div className={`testi-nav reveal-left ${testiRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".1s" }}>
            {testimonials.map((t, i) => (
              <button key={i} className={`t-btn ${i === activeTestimonial ? "active" : ""}`} onClick={() => setActiveTestimonial(i)}>
                <div className="t-name">{t.name}</div>
                <div className="t-role">{t.role}</div>
              </button>
            ))}
          </div>
          <div className={`reveal ${testiRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".2s" }}>
            <div className="t-stars">★★★★★</div>
            <blockquote className="t-quote">"{testimonials[activeTestimonial].quote}"</blockquote>
            <div className="t-attr">— {testimonials[activeTestimonial].name} · {testimonials[activeTestimonial].role}</div>
          </div>
        </div>
      </section>

      {/* ── STORY — photo from left, content from right ── */}
      <section
        className="story-section"
        id="story"
        ref={storyRef.ref as React.RefObject<HTMLElement>}
      >
        <div className={`story-photo reveal-left ${storyRef.visible ? "in-view" : ""}`}>
          <img src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=900&q=85&auto=format" alt="Wardah Story" />
        </div>
        <div className={`story-content reveal-right ${storyRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".1s" }}>
          <div className={`story-eyebrow reveal ${storyRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".25s" }}>Our Story</div>
          <h2 className={`story-title reveal ${storyRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".35s" }}>Pelopor<br />Halal Beauty<br />Indonesia.</h2>
          <p className={`story-body reveal ${storyRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".45s" }}>Dimulai dari tekad seorang apoteker bernama Nurhayati Subakat di 1995. Wardah kini menjadi brand kosmetik halal terbesar Indonesia dengan 300+ produk dan ekspor ke berbagai negara ASEAN.</p>
          <div className="story-nums">
            {[
              { val: "135M", label: "Unit / Tahun" },
              { val: "#1",   label: "Halal Cosmetics" },
              { val: "30+",  label: "Tahun Berdiri" },
            ].map((n, i) => (
              <div key={i} className={`reveal ${storyRef.visible ? "in-view" : ""}`} style={{ transitionDelay: `${0.55 + i * 0.1}s` }}>
                <div className="story-num-val">{n.val}</div>
                <div className="story-num-label">{n.label}</div>
              </div>
            ))}
          </div>
          <a href="https://www.wardahbeauty.com" target="_blank" rel="noopener noreferrer"
            className={`btn-outline-light reveal ${storyRef.visible ? "in-view" : ""}`}
            style={{ transitionDelay: ".85s" }}
          >Baca Selengkapnya</a>
        </div>
      </section>

      {/* ── CTA — zoom-in ── */}
      <section
        className="cta-section"
        id="contact"
        ref={ctaRef.ref as React.RefObject<HTMLElement>}
      >
        <div className={`cta-pre reveal ${ctaRef.visible ? "in-view" : ""}`}>Mulai Sekarang</div>
        <h2 className={`cta-title reveal ${ctaRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".1s" }}>
          Mulai<em>Perjalanan</em>Glowing-mu.
        </h2>
        <p className={`cta-sub reveal ${ctaRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".2s" }}>
          Bergabung dengan jutaan wanita Indonesia yang telah merasakan manfaatnya.
        </p>
        <div className={`cta-actions reveal ${ctaRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".3s" }}>
          <a href="https://www.wardahbeauty.com/en/product/list/all" target="_blank" rel="noopener noreferrer" className="btn-primary">Shop Sekarang</a>
          <button className="btn-outline-dark">Temukan Produkmu</button>
        </div>
      </section>

      {/* ── FOOTER — staggered columns ── */}
      <footer
        className="footer"
        ref={footerRef.ref as React.RefObject<HTMLElement>}
      >
        <div className="footer-top">
          {/* Brand col */}
          <div className={`reveal ${footerRef.visible ? "in-view" : ""}`}>
            <div className="footer-tagline">Inspiring Beauty</div>
            <div className="footer-brand">Wardah</div>
            <p className="footer-desc">Halal beauty yang merayakan kecantikan alami wanita Indonesia dengan formulasi ringan, aman, dan penuh manfaat sejak 1995.</p>
            <div className="footer-socials">
              {["ig","tt","yt","fb"].map(s => <a key={s} href="#" className="footer-social">{s}</a>)}
            </div>
          </div>
          {/* Link cols */}
          {[
            { title: "Produk",     items: ["Skincare","Suncare","Makeup","Haircare","Bodycare"], href: "https://www.wardahbeauty.com/en/product/list/all" },
            { title: "Perusahaan", items: ["Tentang Kami","Blog","Karir","Press","Investor"],   href: "#" },
            { title: "Bantuan",    items: ["FAQ","Kontak","Store Locator","Kebijakan Privasi","Syarat & Ketentuan"], href: "#" },
          ].map((col, ci) => (
            <div
              key={ci}
              className={`footer-col reveal ${footerRef.visible ? "in-view" : ""}`}
              style={{ transitionDelay: `${(ci + 1) * 0.1}s` }}
            >
              <div className="footer-col-title">{col.title}</div>
              <ul>
                {col.items.map(l => (
                  <li key={l}><a href={col.href} target={col.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={`footer-bottom reveal ${footerRef.visible ? "in-view" : ""}`} style={{ transitionDelay: ".4s" }}>
          <div className="footer-bottom-links">
            <a href="#">Privacy</a><a href="#">Terms</a><a href="#">Cookies</a>
          </div>
        </div>
      </footer>
    </>
  );
}