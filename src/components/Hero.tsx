export default function Hero() {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2 md:gap-16 md:px-6 lg:px-8">
        {/* Text content */}
        <div>
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-primary md:text-4xl lg:text-5xl">
            Pomohu vašemu e-shopu{" "}
            <span className="text-cta">vydělávat více</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-gray-600 md:text-xl">
            Jsem Jaroslav Tichý — specialista na růst malých a středních
            e-shopů. Přes 10 let pomáhám podnikatelům zvyšovat obraty pomocí
            PPC kampaní, SEO a konverzní optimalizace.
          </p>
          <div className="mt-8">
            <a
              href="#kontakt"
              className="inline-block rounded-lg bg-cta px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-cta-hover"
            >
              Získejte audit e-shopu zdarma
            </a>
          </div>
        </div>

        {/* Photo placeholder */}
        <div className="flex justify-center md:justify-end">
          <div className="flex h-72 w-72 items-center justify-center rounded-2xl bg-gray-100 text-gray-400 md:h-80 md:w-80 lg:h-96 lg:w-96">
            <svg
              className="h-24 w-24 text-gray-300"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
            <span className="sr-only">Fotografie Jaroslav Tichý</span>
          </div>
        </div>
      </div>
    </section>
  );
}
