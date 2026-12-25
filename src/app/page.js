"use client";
import { useEffect, useState } from "react"; import Image from "next/image";

const gallery = [
  ["rule-hindu.jpg", "Hindu wedding photography by Take Okay Studios"], ["rule-christian.jpg", "Christian wedding photography by Take Okay Studios"], ["rule-beach.jpg", "Beach pre-wedding photography by Take Okay Studios"], ["rule-engagement.jpg", "Engagement photography by Take Okay Studios"], ["rule-temple.jpg", "Temple wedding photography by Take Okay Studios"], ["rule-maternity.jpg", "Maternity photography by Take Okay Studios"], ["rule-birthday.jpg", "Birthday photography with red car by Take Okay Studios"], ["rule-babyshower.jpg", "Baby shower photography by Take Okay Studios"], ["rule-bw.jpg", "Black and white wedding photography by Take Okay Studios"],
  
  
  
  
  
  
  
  
  
];
const services = [
  ["Wedding Photography", "Sacred rituals, candid emotions and timeless portraits from your wedding day in Aruppukkottai and across Virudhunagar District.", "wedding-garland.jpg", "/wedding-photography-aruppukkottai"],
  ["Wedding Videography", "Cinematic wedding films that let you relive the vows, laughter and celebrations, frame by beautiful frame.", "hero-vow.jpg", "#contact"],
  ["Pre-Wedding Shoots", "Romantic, creative pre-wedding stories in scenic locations across Tamil Nadu.", "prewedding-beach.jpg", "/pre-wedding-photography-aruppukkottai"],
  ["Candid Photography", "Real moments and genuine emotions, captured naturally as your celebration unfolds.", "bus-couple.jpg", "/candid-photography-aruppukkottai"],
  ["Engagement", "Elegant engagement photography that marks the beginning of your forever.", "engagement.jpg", "#contact"],
  ["Baby Shower & Events", "Warm, joyful coverage for baby showers, family celebrations and special events.", "babyshower.jpg", "#contact"],
];
const reviews = [
  ["vijaya durga", "Really loved the photography. The pictures are so beautiful, natural and perfectly captured. Your creativity, patience and attention to detail made every moment special. Highly recommended for anyone looking for the best photography experience!"], ["Raji Selvakumar", "We had a wonderful experience with our wedding photographer! The photos and videos captured our special day so beautifully. Thank you for capturing our beautiful memories that we will cherish forever! Highly recommended."], ["Yuvaraj M", "Absolute magic behind the lens from start to finish. Every picture and detail was nailed effortlessly. If you want shots that actually make you stop scrolling, this is the team. Frame-worthy memories I will be obsessing over forever."], ["Abirami M", "Absolutely loved the experience! Beautiful setup, friendly team and amazing photography. They made our little one first birthday photoshoot so special. Every picture is perfect and beyond our expectations. Highly recommended!"], ["saranya raj", "The best affordable photographer in and around Aruppukottai. We booked for our engagement and wedding."], ["Hemalatha", "The photos came out beautifully, with excellent quality and creativity. Very friendly team. Highly recommended."],
  
  
];

export default function Home() {   const [lightbox, setLightbox] = useState(null);   const closeBox = () => setLightbox(null);   const stepBox = (d) => setLightbox((v) => v === null ? v : (v + d + gallery.length) % gallery.length);   useEffect(() => {     if (lightbox === null) return;     const onKey = (e) => { if (e.key === "Escape") closeBox(); if (e.key === "ArrowRight") stepBox(1); if (e.key === "ArrowLeft") stepBox(-1); };     document.addEventListener("keydown", onKey);     document.body.style.overflow = "hidden";     return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };   }, [lightbox]);
  useEffect(() => {
    const items = document.querySelectorAll(".tos .reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
    const safety = setTimeout(() => items.forEach((el) => el.classList.add("in")), 4500);
    let gi = 0, ri = 0;
    const figs = document.querySelectorAll(".tos .gallery figure");
    const cards = document.querySelectorAll(".tos .review");
    const cycle = (list, i) => list.forEach((el, n) => el.classList.toggle("active", n === i));
    cycle(figs, 0); cycle(cards, 0);
    const track = document.querySelector(".tos .gallery"); const gTimer = setInterval(() => { gi = (gi + 1) % figs.length; cycle(figs, gi); if (track && figs[gi]) track.scrollTo({ left: figs[gi].offsetLeft - track.offsetLeft - 24, behavior: "smooth" }); }, 3400);
    const rTimer = setInterval(() => { ri = (ri + 1) % cards.length; cycle(cards, ri); }, 3800);
    return () => { io.disconnect(); clearTimeout(safety); clearInterval(gTimer); clearInterval(rTimer); };
  }, []);

  return (
    <main className="tos">
      <style>{`
        .tos{background:#0d0b09;color:#f5efe6;font-family:Georgia,'Times New Roman',serif;margin:0;overflow-x:hidden}
        .tos *{box-sizing:border-box}.tos a{color:inherit;text-decoration:none}
        @keyframes spinSlow{to{transform:rotate(360deg)}}
        @keyframes spinRev{to{transform:rotate(-360deg)}}
        @keyframes introOut{0%,72%{opacity:1;visibility:visible}100%{opacity:0;visibility:hidden}}
        @keyframes apertureOpen{0%{transform:rotate(0deg) scale(.35);opacity:0}35%{opacity:1}100%{transform:rotate(140deg) scale(1.25);opacity:.95}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(38px)}to{opacity:1;transform:none}}
        @keyframes kenburns{0%{transform:scale(1)}100%{transform:scale(1.12) translate(-1.5%,1.5%)}}
        @keyframes heroZoom{0%{background-size:112%}100%{background-size:128%}}
        @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
        .intro,.intro *{pointer-events:none!important}.intro{position:fixed;inset:0;z-index:100;background:#070605;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;pointer-events:none;animation:introOut 3s ease .2s forwards}
        .aperture{width:190px;height:190px;border-radius:50%;border:2px solid #d8b36a;background:conic-gradient(from 0deg,#171208 0 42deg,#d8b36a 42deg 48deg,#171208 48deg 102deg,#d8b36a 102deg 108deg,#171208 108deg 162deg,#d8b36a 162deg 168deg,#171208 168deg 222deg,#d8b36a 222deg 228deg,#171208 228deg 282deg,#d8b36a 282deg 288deg,#171208 288deg 342deg,#d8b36a 342deg 348deg,#171208 348deg 360deg);box-shadow:0 0 70px rgba(216,179,106,.35),inset 0 0 0 34px #070605;animation:apertureOpen 2.4s cubic-bezier(.22,1,.36,1) forwards}
        .intro p{letter-spacing:.55em;color:#d8b36a;font-family:Arial,sans-serif;font-size:13px;margin:0;animation:fadeUp 1.2s ease .5s both}
        .nav{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:18px 5vw;background:rgba(13,11,9,.94);border-bottom:1px solid #3a2f22;animation:fadeUp 1.1s ease 1.4s both}
        .brand{letter-spacing:.28em;font-size:15px;color:#d8b36a;text-align:center}.brand small{display:block;letter-spacing:.5em;font-size:10px;margin-top:4px}
        .links{display:flex;gap:28px;font-family:Arial,sans-serif;font-size:14px}.cta{background:#d8b36a;color:#171208!important;padding:12px 22px;font-family:Arial,sans-serif;font-weight:700}
        .hero{position:relative;min-height:92vh;display:flex;align-items:flex-end;padding:90px 5vw 70px;overflow:hidden;background:linear-gradient(90deg,rgba(13,11,9,.82) 0%,rgba(13,11,9,.45) 46%,rgba(13,11,9,.08) 78%),linear-gradient(0deg,rgba(13,11,9,.75),transparent 55%),url('/images/hero-vow.jpg') center 68%/cover no-repeat #0d0b09}
        
        .ring:before{content:'';position:absolute;inset:9%;border:1px solid rgba(216,179,106,.4);border-radius:50%;animation:spinRev 34s linear infinite}
        .ring:after{content:'✦';position:absolute;top:-14px;left:50%;color:#d8b36a;font-size:26px}
        .hero-inner{position:relative;z-index:2}.hero-inner>*{animation:fadeUp 1.25s cubic-bezier(.22,1,.36,1) both}
        .hero-inner>*:nth-child(1){animation-delay:1.55s}.hero-inner>*:nth-child(2){animation-delay:1.8s}.hero-inner>*:nth-child(3){animation-delay:2.05s}.hero-inner>*:nth-child(4){animation-delay:2.3s}.hero-inner>*:nth-child(5){animation-delay:2.55s}
        .eyebrow{letter-spacing:.35em;color:#d8b36a;font-family:Arial,sans-serif;font-size:12px;text-transform:uppercase}
        h1{font-size:clamp(52px,8vw,104px);line-height:.98;font-weight:400;margin:22px 0}h1 em,h2 em{color:#d8b36a}
        .hero p{font-family:Arial,sans-serif;font-size:19px;line-height:1.7;max-width:620px;color:#eee5d5}
        .buttons{display:flex;gap:18px;flex-wrap:wrap;margin-top:34px;font-family:Arial,sans-serif}.btn{background:linear-gradient(110deg,#d8b36a,#f3d48a,#d8b36a);background-size:200% auto;animation:shimmer 5s linear infinite;color:#171208!important;padding:16px 28px;font-weight:700}.ghost{border:1px solid #d8b36a;padding:16px 28px}
        .rating{margin-top:34px;font-family:Arial,sans-serif;color:#f3d48a;font-size:18px}
        section{padding:90px 5vw}h2{font-size:clamp(38px,5vw,64px);font-weight:400;line-height:1.08;margin:16px 0 20px}
        .lead{font-family:Arial,sans-serif;line-height:1.8;color:#d9cfbd;max-width:760px;font-size:17px}
        .reveal{opacity:0;transform:translateY(46px);transition:opacity 1.15s cubic-bezier(.22,1,.36,1),transform 1.15s cubic-bezier(.22,1,.36,1)}
        .reveal.in{opacity:1;transform:none}
        .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:26px;margin-top:44px}
        .card{background:#171310;border:1px solid #33291d;overflow:hidden}.card img{width:100%;height:290px;object-fit:cover;display:block;animation:kenburns 14s ease-in-out infinite alternate}
        .card div{padding:26px}.card h3{font-size:28px;font-weight:400;margin:0 0 12px}.card p{font-family:Arial,sans-serif;line-height:1.7;color:#d9cfbd}.card a{color:#d8b36a;font-family:Arial,sans-serif;letter-spacing:.12em;font-size:13px}
        .gallery{display:flex;gap:18px;margin-top:44px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 2px 22px;scrollbar-width:thin}.gallery figure{flex:0 0 min(80vw,400px);scroll-snap-align:center}
        .gallery figure{margin:0;overflow:hidden;background:#171310;border:1px solid transparent;transition:border-color 1s,box-shadow 1s,opacity 1.15s,transform 1.15s}
        .gallery img{width:100%;height:340px;object-fit:cover;display:block;transition:transform 2.4s cubic-bezier(.22,1,.36,1)}
        .gallery figure:hover img,.gallery figure.active img{transform:scale(1.1)}
        .gallery figure.active{border-color:#d8b36a;box-shadow:0 18px 50px rgba(216,179,106,.28)}
        .reviews{background:#171310}.stars{color:#d8b36a;font-size:24px;letter-spacing:4px}
        .review{background:#0d0b09;border:1px solid #33291d;padding:30px;transition:opacity 1.15s,transform 1.15s,border-color 1s,box-shadow 1s}
        .review.active{border-color:#d8b36a;box-shadow:0 18px 50px rgba(216,179,106,.22)}
        .review p{font-family:Arial,sans-serif;line-height:1.8;color:#e8ddcb}.review h3{color:#d8b36a;font-weight:400}
        .contact{text-align:center;background:linear-gradient(rgba(0,0,0,.78),rgba(0,0,0,.78)),url('/images/traditional-couple.jpg') center/cover}
        .contact p{font-family:Arial,sans-serif;line-height:1.9;color:#eee5d5}
        .gallery figure{cursor:zoom-in}.gallery figure:focus{outline:2px solid #d8b36a;outline-offset:3px}.lightbox{position:fixed;inset:0;z-index:200;background:rgba(5,4,3,.96);display:flex;align-items:center;justify-content:center;animation:fadeUp .45s ease both}.lightbox img{max-width:92vw;max-height:88vh;object-fit:contain;border:1px solid #d8b36a;box-shadow:0 30px 90px rgba(0,0,0,.7)}.lightbox button{position:absolute;z-index:2;background:rgba(23,18,8,.9);color:#f3d48a;border:1px solid #d8b36a;width:54px;height:54px;border-radius:50%;font-size:28px;cursor:pointer;display:flex;align-items:center;justify-content:center}.lightbox button:hover{background:#d8b36a;color:#171208}.lb-close{top:22px;right:22px}.lb-prev{left:22px;top:50%;margin-top:-27px}.lb-next{right:22px;top:50%;margin-top:-27px}.lb-count{position:absolute;bottom:22px;left:0;right:0;text-align:center;color:#f3d48a;font-family:Arial,sans-serif;letter-spacing:.25em;font-size:13px} .gallery figure{aspect-ratio:4/5}.gallery img{height:100%!important;animation:kenburns 16s ease-in-out infinite alternate}.gallery figure.active img{animation:none;transform:scale(1.1)} @media(max-width:760px){.links{display:none}.hero{min-height:86vh;background-position:center,center,62% 68%}section{padding:64px 6vw}.gallery{grid-template-columns:repeat(2,1fr);gap:12px}}
        @media(prefers-reduced-motion:reduce){.tos *, .tos *:before, .tos *:after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}.reveal{opacity:1;transform:none}}
      `}</style>
      <div className="intro" aria-hidden="true"><div className="aperture"></div><p>TAKE OKAY STUDIOS</p></div>
      <nav className="nav">
        <a className="brand" href="/">TAKE OKAY<small>STUDIOS</small></a>
        <div className="links"><a href="/">Home</a><a href="#about">About</a><a href="#gallery">Gallery</a><a href="#services">Services</a><a href="#reviews">Reviews</a><a href="#contact">Contact</a></div>
        <a className="cta" href="#contact">Let&apos;s Talk</a>
      </nav>
      <header className="hero"><div className="hero-inner">
        <div className="eyebrow">Take Okay Studios · Aruppukkottai</div>
        <h1>Moments<br/>That Last<br/><em>Forever.</em></h1>
        <p>Wedding photography and videography in Aruppukkottai and Virudhunagar District. Every photograph tells a story — let us make yours unforgettable.</p>
        <div className="buttons"><a className="btn" href="#services">Explore Our Services</a><a className="ghost" href="#gallery">View Gallery</a></div>
        <div className="rating">★★★★★ 5.0 · 64 Google reviews</div>
      </div></header>
      <section id="about" className="reveal">
        <div className="eyebrow">About Take Okay</div>
        <h2>Turning Moments Into <em>Memories.</em></h2>
        <p className="lead">At Take Okay Studios in Aruppukkottai, every moment deserves a story. From traditional weddings and cinematic films to candid celebrations and pre-wedding shoots, we capture love and memories across Aruppukkottai, Virudhunagar and Madurai.</p>
      </section>
      <section id="services">
        <div className="eyebrow reveal">What We Do</div>
        <h2 className="reveal">Wedding Photography<br/>&amp; <em>Videography First.</em></h2>
        <div className="grid">{services.map(([title, text, image, href], i) => (
          <article className="card reveal" key={title} style={{transitionDelay: `${i * 110}ms`}}><Image src={`/images/${image}`} alt={`${title} by Take Okay Studios in Aruppukkottai`} width={720} height={540} sizes="(max-width:760px) 90vw, 400px" quality={72} loading="lazy" /><div><h3>{title}</h3><p>{text}</p><a href={href}>ENQUIRE NOW →</a></div></article>
        ))}</div>
      </section>
      <section id="gallery">
        <div className="eyebrow reveal">Our Recent Work</div>
        <h2 className="reveal">Beautiful Wedding <em>Stories.</em></h2>
        <p className="lead reveal">Every picture holds a beautiful memory — crafted by our wedding photographers and videographers in Aruppukkottai.</p>
        <div className="gallery">{gallery.map(([image, alt], i) => (
          <figure className="reveal" key={image} role="button" tabIndex={0} aria-label={`View photo: ${alt}`} onClick={() => setLightbox(i)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightbox(i); } }} style={{transitionDelay: `${(i % 5) * 110}ms`}}><Image src={`/images/${image}`} alt={alt} width={720} height={900} sizes="(max-width:760px) 80vw, 400px" quality={72} priority={i === 0} loading={i === 0 ? "eager" : "lazy"} /></figure>
        ))}</div>
      </section>
      <section id="reviews" className="reviews">
        <div className="eyebrow reveal">Client Experiences</div>
        <h2 className="reveal">What Our Clients <em>Say.</em></h2>
        <p className="lead reveal"><span className="stars">★★★★★</span><br/>5.0 from 64 Google reviews. Real experiences. Genuine happiness. Beautiful memories.</p>
        <div className="grid">{reviews.map(([name, text], i) => (
          <article className="review reveal" key={name} style={{transitionDelay: `${i * 140}ms`}}><div className="stars">★★★★★</div><p>{text}</p><h3>{name}</h3><p>✓ Google Review</p></article>
        ))}</div>
      </section>
      <section id="contact" className="contact reveal">
        <div className="eyebrow">Let&apos;s Create Something Beautiful</div>
        <h2>Your story deserves<br/>to be <em>remembered.</em></h2>
        <p>Planning a wedding, pre-wedding shoot or special event in Aruppukkottai or Virudhunagar District?</p>
        <p>13/2 East Car Street, Vellaikottai, Aruppukkottai, Tamil Nadu 626101<br/>Mon – Sat · 10 AM – 8 PM · Sunday closed</p>
        <div className="buttons" style={{justifyContent:"center"}}>
          <a className="btn" href="tel:+918015973383">Call +91 80159 73383</a>
          <a className="ghost" href="https://wa.me/918015973383">Chat on WhatsApp</a>
          <a className="ghost" href="mailto:takeokaystudios.apk@gmail.com">Email Us</a>
        </div>
      </section>
    {lightbox !== null && (<div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={closeBox}><button type="button" className="lb-close" aria-label="Close photo" onClick={closeBox}>×</button><button type="button" className="lb-prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); stepBox(-1); }}>‹</button><img src={`/images/${gallery[lightbox][0]}`} alt={gallery[lightbox][1]} onClick={(e) => e.stopPropagation()} /><button type="button" className="lb-next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); stepBox(1); }}>›</button><div className="lb-count">{lightbox + 1} / {gallery.length} — {gallery[lightbox][1]}</div></div>)} </main>
  );
}
