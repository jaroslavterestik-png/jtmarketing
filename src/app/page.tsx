import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CaseStudy from "@/components/CaseStudy";
import AboutMe from "@/components/AboutMe";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CaseStudy />
        <AboutMe />
        <ContactForm />
      </main>
      <Footer />

      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "ProfessionalService",
                "@id": "https://jtmarketing.cz/#business",
                name: "JT Marketing",
                description:
                  "Specialista na růst malých a středních e-shopů. PPC kampaně, SEO optimalizace a konverzní optimalizace.",
                url: "https://jtmarketing.cz",
                email: "info@jtmarketing.cz",
                founder: { "@id": "https://jtmarketing.cz/#person" },
                areaServed: {
                  "@type": "Country",
                  name: "Česká republika",
                },
                serviceType: [
                  "PPC správa",
                  "SEO optimalizace",
                  "Konverzní optimalizace",
                  "Marketing pro e-shopy",
                ],
                knowsLanguage: "cs",
              },
              {
                "@type": "Person",
                "@id": "https://jtmarketing.cz/#person",
                name: "Jaroslav Tichý",
                jobTitle: "Marketing Specialist",
                url: "https://jtmarketing.cz",
                sameAs: [
                  "https://www.linkedin.com/in/jaroslav-tichy",
                ],
              },
              {
                "@type": "WebPage",
                "@id": "https://jtmarketing.cz/#webpage",
                url: "https://jtmarketing.cz",
                name: "JT Marketing — Specialista na růst e-shopů | Jaroslav Tichý",
                description:
                  "Pomohu vašemu e-shopu růst. 10+ let zkušeností s PPC, SEO a konverzní optimalizací pro malé a střední e-shopy.",
                isPartOf: { "@id": "https://jtmarketing.cz/#business" },
                about: { "@id": "https://jtmarketing.cz/#person" },
                inLanguage: "cs",
              },
            ],
          }),
        }}
      />
    </>
  );
}
