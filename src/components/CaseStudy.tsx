const metrics = [
  {
    value: "+XX %",
    label: "Nárůst obratu",
    description: "za prvních 6 měsíců spolupráce",
  },
  {
    value: "X,X×",
    label: "ROAS",
    description: "návratnost investice do reklamy",
  },
  {
    value: "+XX %",
    label: "Konverzní poměr",
    description: "zlepšení oproti výchozímu stavu",
  },
  {
    value: "X+ let",
    label: "Spolupráce",
    description: "kontinuální růst a optimalizace",
  },
];

export default function CaseStudy() {
  return (
    <section id="vysledky" className="bg-dark-section py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold text-white md:text-3xl lg:text-4xl">
          Výsledky, které mluví za vše
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-base text-gray-300 md:text-lg">
          Case study: levnekoreni.cz
        </p>

        {/* Metric cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl bg-white/10 p-6 text-center backdrop-blur-sm"
            >
              <p className="text-3xl font-bold text-cta md:text-4xl">
                {metric.value}
              </p>
              <p className="mt-2 text-base font-semibold text-white">
                {metric.label}
              </p>
              <p className="mt-1 text-sm text-gray-300">{metric.description}</p>
            </div>
          ))}
        </div>

        {/* Story paragraph */}
        <div className="mx-auto mt-12 max-w-3xl text-center">
          <p className="text-base leading-relaxed text-gray-200 md:text-lg">
            S e-shopem levnekoreni.cz spolupracuji od samého začátku. Společně
            jsme vybudovali efektivní marketingovou strategii postavenou na
            datech, která přináší stabilní růst obratu měsíc co měsíc. Od PPC
            kampaní přes optimalizaci produktových feedů až po konverzní
            vylepšení — každý krok je podložený čísly.
          </p>
        </div>
      </div>
    </section>
  );
}
