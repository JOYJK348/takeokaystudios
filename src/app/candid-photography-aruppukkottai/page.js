export const metadata = {
  title: "Candid Photography in Aruppukkottai",
  description:
    "Candid wedding and event photography in Aruppukkottai by Take Okay Studios, 13/2 East Car Street, Vellaikottai, Aruppukkottai, Tamil Nadu 626101. Open Monday to Saturday, 10:00 AM to 8:00 PM; Sunday closed.",
  alternates: { canonical: "/candid-photography-aruppukkottai" },
  openGraph: {
    title: "Candid Photography in Aruppukkottai | Take Okay Studios",
    description: "Candid wedding and event photography in Aruppukkottai by Take Okay Studios.",
    url: "https://takeokaystudios.com/candid-photography-aruppukkottai",
    images: [{ url: "/images/services/candid.webp", alt: "Candid photography by Take Okay Studios" }],
  },
};

const wrap = { maxWidth: 1024, margin: "0 auto", padding: "64px 24px", lineHeight: 1.8 };
const img = { width: "100%", height: "auto", display: "block", borderRadius: 16, margin: "40px 0" };

export default function CandidPhotographyPage() {
  return (
    <main style={wrap}>
      <p>Take Okay Studios, Aruppukkottai</p>
      <h1>Candid Photography in Aruppukkottai</h1>
      <p>
        Take Okay Studios captures natural, unposed candid moments at weddings and events
        in Aruppukkottai. Visit us at 13/2 East Car Street, Vellaikottai, Aruppukkottai,
        Tamil Nadu 626101, Monday to Saturday between 10:00 AM and 8:00 PM. We are closed
        on Sundays.
      </p>
      <img src="/images/services/candid.webp" alt="Candid photography by Take Okay Studios in Aruppukkottai" style={img} />
      <h2>Book candid photography</h2>
      <p>
        Email us at{" "}
        <a href="mailto:takeokaystudios.apk@gmail.com">takeokaystudios.apk@gmail.com</a>{" "}
        to book candid photography in Aruppukkottai and nearby areas. You can also see our{" "}
        <a href="/wedding-photography-aruppukkottai">wedding photography</a>{" "}
        and{" "}
        <a href="/pre-wedding-photography-aruppukkottai">pre-wedding photography</a>{" "}
        services.
      </p>
    </main>
  );
}
