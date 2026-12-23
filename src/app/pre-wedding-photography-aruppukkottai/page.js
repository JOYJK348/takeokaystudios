export const metadata = {
  title: "Pre-Wedding Photography in Aruppukkottai",
  description:
    "Pre-wedding photography and couple shoots in Aruppukkottai by Take Okay Studios, 13/2 East Car Street, Vellaikottai, Aruppukkottai, Tamil Nadu 626101. Open Monday to Saturday, 10:00 AM to 8:00 PM; Sunday closed.",
  alternates: { canonical: "/pre-wedding-photography-aruppukkottai" },
  openGraph: {
    title: "Pre-Wedding Photography in Aruppukkottai | Take Okay Studios",
    description: "Pre-wedding photography and couple shoots in Aruppukkottai by Take Okay Studios.",
    url: "https://takeokaystudios.com/pre-wedding-photography-aruppukkottai",
    images: [{ url: "/images/services/pre-wedding.jpg", alt: "Pre-wedding photography by Take Okay Studios" }],
  },
};

export default function PreWeddingPhotographyPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm font-medium uppercase tracking-wide">Take Okay Studios, Aruppukkottai</p>
      <h1 className="mt-3 text-4xl font-bold">Pre-Wedding Photography in Aruppukkottai</h1>
      <p className="mt-6 text-lg leading-8">
        Plan a relaxed pre-wedding or couple shoot in Aruppukkottai with Take Okay Studios.
        Visit us at 13/2 East Car Street, Vellaikottai, Aruppukkottai, Tamil Nadu 626101,
        Monday to Saturday between 10:00 AM and 8:00 PM. We are closed on Sundays.
      </p>
      <img
        src="/images/services/pre-wedding.jpg"
        alt="Pre-wedding photography by Take Okay Studios in Aruppukkottai"
        className="mt-10 w-full rounded-2xl object-cover"
      />
      <h2 className="mt-12 text-2xl font-semibold">Book your pre-wedding shoot</h2>
      <p className="mt-4 leading-8">
        Email us at{" "}
        <a href="mailto:takeokaystudios.apk@gmail.com" className="underline">
          takeokaystudios.apk@gmail.com
        </a>{" "}
        to plan your pre-wedding shoot in Aruppukkottai and nearby areas. You can also see
        our{" "}
        <a href="/wedding-photography-aruppukkottai" className="underline">wedding photography</a>{" "}
        and{" "}
        <a href="/candid-photography-aruppukkottai" className="underline">candid photography</a>{" "}
        services.
      </p>
    </main>
  );
}
