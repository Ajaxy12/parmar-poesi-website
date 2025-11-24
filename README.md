# Pärmar & Poesi - Webbplats

Detta är webbplatsen för Pärmar & Poesi, en lokal bokhandel som specialiserar sig på att skapa en plattform för böcker och evenemang.

## Projektbeskrivning

Webbplatsen är utvecklad för att:
- Marknadsföra bokhandelns utbud av böcker
- Visa kommande evenemang
- Erbjuda kontaktformulär för kundkommunikation
- Skapa en tillgänglig och SEO-optimerad webbplats

## Teknisk stack

### HTML
- **Semantisk HTML5**: Använder semantiska element som `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, och `<address>` för bättre SEO och tillgänglighet
- **Tillgänglighet**: ARIA-attribut, alt-texter för bilder, tangentbordsnavigation
- **SEO-optimering**: Metadata, longtail keywords, korrekt rubrikhierarki

### CSS
- **SASS**: Preprocessor med variabler, mixins och nesting
  - Variabler för färger, spacing och typografi
  - Mixins för responsiv design (mobile, tablet, desktop)
  - Nesting för organiserad och lättunderhållen kod
- **Tailwind CSS**: Utility-first CSS framework för snabb styling av specifika element (knappar, menyer)

### JavaScript
- Responsiv navigationsmeny med hamburger-meny på mobil
- Formulärvalidering
- Tillgänglighetsförbättringar (ARIA-attribut, tangentbordsnavigation)

## Projektstruktur

```
parmar-poesi-website/
├── index.html          # Huvudsida
├── scss/               # SASS-källfiler
│   ├── _variables.scss # Variabler (färger, spacing, etc.)
│   ├── _mixins.scss    # Mixins (media queries, etc.)
│   ├── _header.scss    # Header-styling
│   ├── _nav.scss       # Navigation-styling
│   ├── _footer.scss    # Footer-styling
│   └── main.scss       # Huvudfil som importerar alla partials
├── css/                # Kompilerad CSS (genereras från SASS)
│   └── main.css
├── js/                 # JavaScript-filer
│   └── main.js         # Huvud-JavaScript för interaktivitet
├── images/             # Bildfiler
└── README.md           # Denna fil
```

## Funktioner

### Semantisk HTML-struktur
- `<header>`: Sidans header med titel
- `<nav>`: Navigationsmeny med ARIA-attribut
- `<main>`: Huvudinnehåll med sektioner
- `<section>`: Tematiska avsnitt (istället för `<div>`)
- `<footer>`: Sidans footer
- `<address>`: Kontaktinformation

### Responsiv design
- **Mobile-first approach**: Designen fungerar på alla enheter
- **Hamburger-meny**: Navigationsmeny kollapsar till hamburger-meny på mobil
- **Flexbox layout**: Responsiv layout med flexbox och media queries
- **Breakpoints**: 
  - Mobile: max-width 768px
  - Tablet: 769px - 1024px
  - Desktop: min-width 1025px

### Tillgänglighet
- **ARIA-attribut**: Förbättrad tillgänglighet för skärmläsare
- **Alt-texter**: Alla bilder har beskrivande alt-texter
- **Tangentbordsnavigation**: Alla interaktiva element är tillgängliga via tangentbord
- **Färgkontrast**: Bra kontrast mellan text och bakgrund
- **Skip-link**: Länk för att hoppa till huvudinnehåll

### SEO-optimering
- **Metadata**: Relevanta meta-taggar med beskrivningar och nyckelord
- **Longtail keywords**: Strategiskt använda nyckelord i rubriker och brödtext
- **Rubrikhierarki**: Korrekt användning av h1, h2, h3
- **Semantisk struktur**: Semantisk HTML hjälper sökmotorer förstå innehållet

### SASS-funktioner
- **Variabler**: Färger, spacing, typografi
- **Mixins**: Media queries för responsiv design
- **Nesting**: Organiserad och lättunderhållen kodstruktur

### Tailwind CSS
- Används för att styla specifika element som knappar och menyer
- Utility-klasser för snabb styling

## Installation och användning

### Förutsättningar
- Node.js och npm (för SASS-kompilering och Tailwind CSS)
- Git (för versionshantering)

### Steg för att kompilera SASS

1. Installera SASS globalt:
```bash
npm install -g sass
```

2. Kompilera SASS till CSS:
```bash
sass scss/main.scss css/main.css
```

3. För automatisk kompilering vid ändringar:
```bash
sass --watch scss/main.scss:css/main.css
```

### Tailwind CSS
Tailwind CSS är inkluderad via CDN i `index.html`. För produktion kan du använda Tailwind CLI för att skapa en optimerad version.

## Validering och testning

### HTML-validering
Validera HTML-koden med [W3C Markup Validator](https://validator.w3.org/)

### CSS-validering
Validera CSS-koden med [W3C CSS Validator](https://jigsaw.w3.org/css-validator/)

### Cross-browser testing
Webbplatsen har testats i:
- Chrome 120+
- Firefox 121+
- Safari 17+
- Edge 120+

### Tillgänglighetstestning
- WAVE (Web Accessibility Evaluation Tool)
- Lighthouse (tillgänglighetsaudit)

## Versionshantering

Projektet använder Git för versionshantering. Alla ändringar committas med tydliga commit-meddelanden.

### Git-kommandon som används i projektet:

```bash
# Kontrollera status
git status

# Lägg till filer
git add .

# Committa ändringar
git commit -m "Beskrivande commit-meddelande"

# Pusha till GitHub
git push origin main

# Hämta senaste ändringar
git pull origin main
```

### Kommandon för att skicka uppdateringar:

För att skicka ändringar till GitHub används följande kommandon:

```bash
# 1. Kontrollera status - se vilka filer som har ändrats
git status

# 2. Lägg till filer - lägg till alla ändrade filer
git add .

# 3. Committa ändringar - spara ändringarna med ett beskrivande meddelande
git commit -m "Beskrivande commit-meddelande"

# 4. Pusha till GitHub - skicka ändringarna till GitHub
git push origin main
```

### Hämta uppdateringar från GitHub:

För att hämta senaste ändringar från GitHub när projektet arbetas med på flera datorer:

```bash
# Hämta senaste ändringar från GitHub
git pull origin main
```

Projektet är hostat på GitHub: https://github.com/Ajaxy12/parmar-poesi-website

## Licens

Detta projekt är licensierad under MIT License. Se [LICENSE](LICENSE) filen för mer information.

Projektet är skapat för utbildningssyfte och demonstrerar användning av semantisk HTML, SASS, Tailwind CSS och responsiv design.

## Kontakt

För frågor om projektet, kontakta projektägaren:

- **Utvecklare**: Amir Hemmatnia
- **GitHub**: [Ajaxy12](https://github.com/Ajaxy12)
- **Projekt**: [parmar-poesi-website](https://github.com/Ajaxy12/parmar-poesi-website)

