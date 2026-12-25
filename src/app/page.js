"use client";
const gallery = [
  ["hero-vow.jpg", "Wedding vows captured by Take Okay Studios"],
  ["wedding-garland.jpg", "Traditional wedding garland ceremony in Aruppukkottai"],
  ["bride-portrait.jpg", "Bridal portrait by Take Okay Studios"],
  ["traditional-couple.jpg", "Traditional wedding couple portrait"],
  ["prewedding-beach.jpg", "Pre-wedding beach photoshoot"],
  ["wedding-bicycle.jpg", "Creative wedding couple photoshoot"],
  ["engagement.jpg", "Engagement photography by Take Okay Studios"],
  ["bus-couple.jpg", "Candid couple photography"],
  ["outdoor-temple.jpg", "Outdoor temple wedding photography"],
  ["babyshower.jpg", "Baby shower photography by Take Okay Studios"],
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
  ["Uva", "Photographer Jaya Murugan really helped us walk through everything, from the package details to album design."],
  ["vignesh", "Fantastic photographers, they do creative shoots well. Personally, I experienced the best studio."],
  ["Raja Raja", "I am so satisfied with my engagement album."],
];

export default function Home() {
  return (
    <main className="tos">
      <style jsx global>{`
        .tos{background:#0d0b09;color:#f5efe6;font-family:Georgia,'Times New Roman',serif;margin:0}
        .tos *{box-sizing:border-box}.tos a{color:inherit;text-decoration:none}
        .nav{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:18px 5vw;background:rgba(13,11,9,.94);border-bottom:1px solid #3a2f22}
        .brand{letter-spacing:.28em;font-size:15px;color:#d8b36a;text-align:center}.brand small{display:block;letter-spacing:.5em;font-size:10px;margin-top:4px}
        .links{display:flex;gap:28px;font-family:Arial,sans-serif;font-size:14px}.cta{background:#d8b36a;color:#171208!important;padding:12px 22px;font-family:Arial,sans-serif;font-weight:700}
        .hero{min-height:88vh;display:flex;align-items:center;padding:80px 5vw;background:linear-gradient(90deg,rgba(0,0,0,.88),rgba(0,0,0,.45),rgba(0,0,0,.08)),url('/images/hero-vow.jpg') center/cover}
        .eyebrow{letter-spacing:.35em;color:#d8b36a;font-family:Arial,sans-serif;font-size:12px;text-transform:uppercase}
        h1{font-size:clamp(52px,8vw,104px);line-height:.98;font-weight:400;margin:22px 0}h1 em,h2 em{color:#d8b36a}
        .hero p{font-family:Arial,sans-serif;font-size:19px;line-height:1.7;max-width:620px;color:#eee5d5}
        .buttons{display:flex;gap:18px;flex-wrap:wrap;margin-top:34px;font-family:Arial,sans-serif}.btn{background:#d8b36a;color:#171208!important;padding:16px 28px;font-weight:700}.ghost{border:1px solid #d8b36a;padding:16px 28px}
        .rating{margin-top:34px;font-family:Arial,sans-serif;color:#f3d48a;font-size:18px}
        section{padding:90px 5vw}h2{font-size:clamp(38px,5vw,64px);font-weight:400;line-height:1.08;margin:16px 0 20px}
        .lead{font-family:Arial,sans-serif;line-height:1.8;color:#d9cfbd;max-width:760px;font-size:17px}
        .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:26px;margin-top:44px}
        .card{background:#171310;border:1px solid #33291d;overflow:hidden}.card img{width:100%;height:290px;object-fit:cover;display:block}
        .card div{padding:26px}.card h3{font-size:28px;font-weight:400;margin:0 0 12px}.card p{font-family:Arial,sans-serif;line-height:1.7;color:#d9cfbd}.card a{color:#d8b36a;font-family:Arial,sans-serif;letter-spacing:.12em;font-size:13px}
        .gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;margin-top:44px}
        .gallery figure{margin:0;overflow:hidden;background:#171310}.gallery img{width:100%;height:340px;object-fit:cover;display:block;transition:transform .5s}.gallery figure:hover img{transform:scale(1.05)}
        .reviews{background:#171310}.stars{color:#d8b36a;font-size:24px;letter-spacing:4px}
        .review{background:#0d0b09;border:1px solid #33291d;padding:30px}.review p{font-family:Arial,sans-serif;line-height:1.8;color:#e8ddcb}.review h3{color:#d8b36a;font-weight:400}
        .contact{text-align:center;background:linear-gradient(rgba(0,0,0,.78),rgba(0,0,0,.78)),url('/images/traditional-couple.jpg') center/cover}
        .contact p{font-family:Arial,sans-serif;line-height:1.9;color:#eee5d5}
        @media(max-width:760px){.links{display:none}.hero{min-height:76vh}section{padding:64px 6vw}}
      `}</style>
      <nav className="nav">
        <a className="brand" href="/">TAKE OKAY<small>STUDIOS</small></a>
        <div className="links"><a href="/">Home</a><a href="#about">About</a><a href="#gallery">Gallery</a><a href="#services">Services</a><a href="#reviews">Reviews</a><a href="#contact">Contact</a></div>
        <a className="cta" href="#contact">Let&apos;s Talk</a>
      </nav>
      <header className="hero"><div>
        <div className="eyebrow">Take Okay Studios · Aruppukkottai</div>
        <h1>Moments<br/>That Last<br/><em>Forever.</em></h1>
        <p>Wedding photography and videography in Aruppukkottai and Virudhunagar District. Every photograph tells a story — let us make yours unforgettable.</p>
        <div className="buttons"><a className="btn" href="#services">Explore Our Services</a><a className="ghost" href="#gallery">View Gallery</a></div>
        <div className="rating">★★★★★ 5.0 · 62 Google reviews</div>
      </div></header>
      <section id="about">
        <div className="eyebrow">About Take Okay</div>
        <h2>Turning Moments Into <em>Memories.</em></h2>
        <p className="lead">At Take Okay Studios in Aruppukkottai, every moment deserves a story. From traditional weddings and cinematic films to candid celebrations and pre-wedding shoots, we capture love and memories across Aruppukkottai, Virudhunagar and Madurai.</p>
      </section>
      <section id="services">
        <div className="eyebrow">What We Do</div>
        <h2>Wedding Photography<br/>&amp; <em>Videography First.</em></h2>
        <div className="grid">{services.map(([title, text, image, href]) => (
          <article className="card" key={title}><img src={`/images/${image}`} alt={`${title} by Take Okay Studios in Aruppukkottai`}/><div><h3>{title}</h3><p>{text}</p><a href={href}>ENQUIRE NOW →</a></div></article>
        ))}</div>
      </section>
      <section id="gallery">
        <div className="eyebrow">Our Recent Work</div>
        <h2>Beautiful Wedding <em>Stories.</em></h2>
        <p className="lead">Every picture holds a beautiful memory — crafted by our wedding photographers and videographers in Aruppukkottai.</p>
        <div className="gallery">{gallery.map(([image, alt]) => (
          <figure key={image}><img src={`/images/${image}`} alt={alt} loading="lazy"/></figure>
        ))}</div>
      </section>
      <section id="reviews" className="reviews">
        <div className="eyebrow">Client Experiences</div>
        <h2>What Our Clients <em>Say.</em></h2>
        <p className="lead"><span className="stars">★★★★★</span><br/>5.0 from 62 Google reviews. Real experiences. Genuine happiness. Beautiful memories.</p>
        <div className="grid">{reviews.map(([name, text]) => (
          <article className="review" key={name}><div className="stars">★★★★★</div><p>{text}</p><h3>{name}</h3><p>✓ Google Review</p></article>
        ))}</div>
      </section>
      <section id="contact" className="contact">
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
    </main>
  );
}
