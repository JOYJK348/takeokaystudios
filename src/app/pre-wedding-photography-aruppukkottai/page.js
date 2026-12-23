export const metadata = {
  title: "Pre-Wedding Photography in Aruppukkottai",
  description:
    "Pre-wedding photography and couple shoots in Aruppukkottai by Take Okay Studios, 13/2 East Car Street, Vellaikottai, Aruppukkottai, Tamil Nadu 626101. Open Monday to Saturday, 10:00 AM to 8:00 PM; Sunday closed.",
  alternates: { canonical: "/pre-wedding-photography-aruppukkottai" },
  openGraph: {
    title: "Pre-Wedding Photography in Aruppukkottai | Take Okay Studios",
    description: "Pre-wedding photography and couple shoots in Aruppukkottai by Take Okay Studios.",
    url: "https://takeokaystudios.com/pre-wedding-photography-aruppukkottai",
    images: [{ url: "/images/services/prewedding.webp", alt: "Pre-wedding photography by Take Okay Studios" }],
  },
};

const wrap = { maxWidth: 1024, margin: "0 auto", padding: "64px 24px", lineHeight: 1.8 };
const img = { width: "100%", height: "auto", display: "block", borderRadius: 16, margin: "40px 0" };

export default function PreWeddingPhotographyPage() {
  return (
    <main style={wrap}>
      <p>Take Okay Studios, Aruppukkottai</p>
      <h1>Pre-Wedding Photography in Aruppukkottai</h1>
      <p>
        Plan a relaxed pre-wedding or couple shoot in Aruppukkottai with Take Okay Studios.
        Visit us at 13/2 East Car Street, Vellaikottai, Aruppukkottai, Tamil Nadu 626101,
        Monday to Saturday between 10:00 AM and 8:00 PM. We are closed on Sundays.
      </p>
      <img src="/images/services/prewedding.webp" alt="Pre-wedding photography by Take Okay Studios in Aruppukkottai" style={img} />
      <h2>Book your pre-wedding shoot</h2>
      <p>
        Email us at{" "}
        <a href="mailto:takeokaystudios.apk@gmail.com">takeokaystudios.apk@gmail.com</a>{" "}
        to plan your pre-wedding shoot in Aruppukkottai and nearby areas. You can also see
        our{" "}
        <a href="/wedding-photography-aruppukkottai">wedding photography</a>{" "}
        and{" "}
        <a href="/candid-photography-aruppukkottai">candid photography</a>{" "}
        services.
      </p>
    </main>
  );
}
