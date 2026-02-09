export async function GET() {
  const content = `# JT Marketing
## About
JT Marketing is a Czech marketing consultancy run by Jaroslav Tichý, specializing in growth strategies for small and medium-sized e-commerce businesses.

## Services
- PPC campaign management (Google Ads, Sklik)
- SEO optimization
- Conversion rate optimization
- E-commerce audit and strategy

## Specialization
- Small and medium e-commerce stores in the Czech Republic
- Data-driven marketing with measurable ROI
- Performance-based pricing model ("I earn when you earn")

## Contact
- Website: https://jtmarketing.cz
- Email: info@jtmarketing.cz
- LinkedIn: https://www.linkedin.com/in/jaroslav-tichy

## Case Study
- Client: levnekoreni.cz (Czech e-shop for spices)
- Long-term partnership with continuous revenue growth

## Language
Primary content language: Czech (čeština)
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
