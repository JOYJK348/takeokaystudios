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

export default function CandidPhotographyPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm font-medium uppercase tracking-wide">Take Okay Studios, Aruppukkottai</p>
      <h1 className="mt-3 text-4xl font-bold">Candid Photography in Aruppukkottai</h1>
      <p className="mt-6 text-lg leading-8">
        Take Okay Studios captures natural, unposed candid moments at weddings and events
        in Aruppukkottai. Visit us at 13/2 East Car Street, Vellaikottai, Aruppukkottai,
        Tamil Nadu 626101, Monday to Saturday between 10:00 AM and 8:00 PM. We are closed
        on Sundays.
      </p>
      <img
        src="/images/services/candid.webp"
        alt="Candid photography by Take Okay Studios in Aruppukkottai"
        className="mt-10 w-full rounded-2xl object-cover"
      />
      <h2 className="mt-12 text-2xl font-semibold">Book candid photography</h2>
      <p className="mt-4 leading-8">
        Email us at{" "}
        <a href="mailto:takeokaystudios.apk@gmail.com" className="underline">
          takeokaystudios.apk@gmail.com
        </a>{" "}
        to book candid photography in Aruppukkottai and nearby areas. You can also see our{" "}
        <a href="/wedding-photography-aruppukkottai" className="underline">wedding photography</a>{" "}
        and{" "}
        <a href="/pre-wedding-photography-aruppukkottai" className="underline">pre-wedding photography</a>{" "}
        services.
      </p>
    </main>
  );
}
