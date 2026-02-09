# CLAUDE.md — jtmarketing.cz

## Popis projektu
**jtmarketing.cz** je konverzní single-page landing page pro Jaroslava Tichého — specialistu na růst malých a středních e-shopů. Cíl stránky je představit Jaroslava jako přístupného partnera a získat leads přes formulář "Audit e-shopu zdarma".

- **Doména:** jtmarketing.cz (DNS na Wedos → přesměrování na Vercel)
- **Jazyk obsahu:** Čeština
- **Cílová skupina:** Majitelé malých e-shopů v ČR

## Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Jazyk:** TypeScript
- **Styling:** Tailwind CSS 4
- **Font:** Inter (self-hosted přes `next/font/local`, woff2 soubory v `/public/fonts/`)
- **Formulář:** Resend API (přes Next.js Route Handler)
- **Hosting:** Vercel (plánovaný)
- **Repository:** GitHub

## Pravidlo #1 — Způsob práce
**Než začneš kódovat COKOLIV, vždy navrhni 2 nejlepší řešení daného problému a zeptej se mě, které chci použít.** Já jsem dirigent, ty jsi exekutor. Nikdy nerozhoduj sám o architektuře, layoutu ani designových volbách.

## Barevná paleta (striktně dodržovat)
| Účel | Hex |
|------|-----|
| Pozadí (primární) | `#FFFFFF` |
| Text (primární) | `#111111` |
| CTA / accent | `#e7302a` |
| CTA hover | `#cb0000` |
| Kontrastní sekce | `#203a4b` |
| Text na tmavém pozadí | `#FFFFFF` / `#e7302a` |

## Stav projektu

### Hotovo (Fáze 1)
- [x] Next.js 16 projekt inicializován (create-next-app + cleanup)
- [x] Tailwind CSS 4 s custom barvami (`cta`, `cta-hover`, `dark-section`, `primary`)
- [x] Inter font — self-hosted přes `next/font/local` (latin + latin-ext woff2)
- [x] Header — sticky navigace, hamburger menu na mobilu (useState)
- [x] Hero — split layout (text vlevo, foto placeholder vpravo)
- [x] Case Study — tmavě modrá sekce (#203a4b), 4 metriky v kartách (placeholder data)
- [x] O mně — osobní příběh, foto placeholder, "Vydělávám, když vyděláváte vy"
- [x] Kontaktní formulář — 3 pole (jméno, email, URL), client+server validace, success state
- [x] Footer — copyright, LinkedIn, email, levnekoreni.cz
- [x] API route `/api/contact` — Resend s lazy inicializací
- [x] SEO metadata — title, description, keywords, OG tags, Twitter Cards, canonical
- [x] Schema.org JSON-LD — ProfessionalService, Person, WebPage
- [x] `/robots.txt` — AI boti povoleni (GPTBot, ClaudeBot, PerplexityBot, Google-Extended)
- [x] `/sitemap.xml` — dynamicky generovaný
- [x] `/llms.txt` — strojově čitelný popis pro AI agenty
- [x] `humans.txt` — info o týmu a technologiích
- [x] Security headers — X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy
- [x] `.env.example` — šablona pro environment proměnné
- [x] Build prochází bez chyb, ESLint clean

### Zbývá (budoucí fáze)
- [ ] Nasazení na Vercel + custom doména
- [ ] Resend API klíč + ověření odesílání emailů
- [ ] Nahradit placeholder fotky profesionálními
- [ ] Doplnit reálná čísla do case study
- [ ] Doplnit skutečné LinkedIn URL
- [ ] OG image (1200x630) pro sociální sítě
- [ ] Favicon přizpůsobit (aktuálně default Next.js)
- [ ] Testování PageSpeed (cíl 95+ mobile i desktop)
- [ ] Core Web Vitals ověření
- [ ] GDPR compliance review
- [ ] Finální review copy textů

## Historie rozhodnutí

| # | Rozhodnutí | Volba | Důvod |
|---|-----------|-------|-------|
| 1 | Inicializace projektu | `create-next-app` + cleanup | Spolehlivé nastavení TS, Tailwind 4, ESLint; zbytečné soubory smazány |
| 2 | Hero layout | Split layout (text vlevo, foto vpravo) | Klasický dvousloupcový layout, stackuje se na mobilu |
| 3 | Mobilní menu | useState (minimální React) | Lepší UX (zavření po kliku na odkaz), zanedbatelný bundle impact |
| 4 | Font loading | `next/font/local` místo `next/font/google` | Google Fonts blokované v build env; lokální = 0 externích požadavků = rychlejší |

## Struktura projektu
```
src/
├── app/
│   ├── layout.tsx              # Root layout + metadata + font
│   ├── page.tsx                # Landing page + Schema.org JSON-LD
│   ├── globals.css             # Tailwind 4 + custom theme
│   ├── api/contact/route.ts    # Resend API endpoint
│   ├── robots.ts               # Dynamický robots.txt
│   ├── sitemap.ts              # Dynamický sitemap.xml
│   └── llms.txt/route.ts       # AI-readable endpoint
├── components/
│   ├── Header.tsx              # Sticky nav + mobile hamburger
│   ├── Hero.tsx                # Split layout hero
│   ├── CaseStudy.tsx           # Metriky + příběh (tmavé pozadí)
│   ├── AboutMe.tsx             # Osobní sekce
│   ├── ContactForm.tsx         # Formulář s validací
│   └── Footer.tsx              # Patička
└── lib/
    └── resend.ts               # Lazy-init Resend klient
```

## Co dodá klient
- [ ] Resend API klíč (`RESEND_API_KEY`)
- [ ] Konkrétní čísla pro case study levnekoreni.cz
- [ ] Profesionální fotka (nahradí SVG placeholder)
- [ ] Skutečné LinkedIn URL
- [ ] Review/schválení copy textů
- [ ] OG image (nebo podklady pro jeho vytvoření)

## Výkonnostní pravidla
- Žádné animace, parallax, scroll efekty
- Žádné externí JS knihovny (Framer Motion, GSAP, AOS)
- Žádné externí fonty mimo `next/font` systém
- Žádné stock fotky — pouze placeholder/avatar
- Žádné cookie bannery, chatboty, pop-upy
- Cíl: PageSpeed 95+ mobile i desktop
