export default function AboutMe() {
  return (
    <section id="o-mne" className="py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2 md:gap-16 md:px-6 lg:px-8">
        {/* Photo placeholder */}
        <div className="flex justify-center md:justify-start">
          <div className="flex h-64 w-64 items-center justify-center rounded-2xl bg-gray-100 text-gray-400 md:h-72 md:w-72 lg:h-80 lg:w-80">
            <svg
              className="h-20 w-20 text-gray-300"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
            <span className="sr-only">Fotografie Jaroslav Tichý</span>
          </div>
        </div>

        {/* Text content */}
        <div>
          <h2 className="text-2xl font-bold text-primary md:text-3xl lg:text-4xl">
            Kdo za tím stojí
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-gray-600 md:text-lg">
            <p>
              Jmenuji se Jaroslav Tichý a přes 10 let pomáhám malým a středním
              e-shopům růst. Nejsem velká agentura s desítkami klientů — jsem
              jeden člověk, který se vašemu projektu věnuje osobně.
            </p>
            <p>
              Sám provozuji vlastní e-shop, takže vím, jaké to je řešit
              marketing s omezeným rozpočtem. Rozumím každodenním výzvám
              podnikatelů v e-commerce a vím, co funguje v praxi — ne jen v
              teorii.
            </p>
            <p>
              Moje specializace? PPC kampaně (Google Ads, Sklik), SEO a
              konverzní optimalizace. Zaměřuji se na to, aby každá koruna
              investovaná do marketingu přinášela měřitelné výsledky.
            </p>
            <p className="font-semibold text-primary">
              Můj model spolupráce je jednoduchý:{" "}
              <span className="text-cta">
                Vydělávám, když vyděláváte vy.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
