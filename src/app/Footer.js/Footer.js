export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 px-6 py-10 text-center text-sm leading-7">
      <p className="text-base font-semibold">Take Okay Studios</p>
      <p>13/2 East Car Street, Vellaikottai, Aruppukkottai, Tamil Nadu 626101</p>
      <p>Open Monday to Saturday, 10:00 AM to 8:00 PM. Sunday closed.</p>
      <p>
        <a href="mailto:takeokaystudios.apk@gmail.com" className="underline">
          takeokaystudios.apk@gmail.com
        </a>
      </p>
      <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2">
        <a href="/wedding-photography-aruppukkottai" className="underline">Wedding Photography</a>
        <a href="/pre-wedding-photography-aruppukkottai" className="underline">Pre-Wedding Photography</a>
        <a href="/candid-photography-aruppukkottai" className="underline">Candid Photography</a>
      </nav>
      <p>
        <a
          href="https://search.google.com/local/writereview?placeid=ChIJzW11RwAxATsR0Vo2QFGLcio"
          target="_blank"
          rel="noreferrer"
          className="font-medium underline"
        >
          Review us on Google
        </a>
      </p>
    </footer>
  );
}
