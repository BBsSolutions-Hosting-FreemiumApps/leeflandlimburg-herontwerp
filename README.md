# Leefland Limburg — herontwerp homeb

Herontwerp van de homeb-pagina van leeflandlimburg.nl als semantische one-pager.
Alle originele teksten en sectiestructuur zijn behouden; presentatie is gemoderniseerd
voor conversie en voor latere omzetting naar WordPress / CrocoBuilder.

## Structuur

- `index.html` — semantische one-pager (hero, text, waardekaarten, 4 detailsecties, cta, footer)
- `css/style.css` — :root design tokens + BEM component-classes
- `js/main.js` — minimalistische vanilla JS (nav-toggle, header-status, reveal, image-fallback)

## Afspraken

- Géén Tailwind-utility-classes; één CSS-bestand met herbruikbare component-classes.
- `data-section`-labels per sectie voor de CrocoBuilder-conversie (hero, text, about, cta, footer).
- Onbekende waarden staan tussen vierkante haken als placeholder ([e-mailadres], [KvK-nummer], etc.).
- Fonts: productie zelf hosten als woff2; Fraunces (display) via CDN is alleen voor deze demo-fase.

Gebouwd door Vibe (22-11-2026) op basis van de livepagina leeflandlimburg.nl/homeb.
