# Bilder för Pärmar & Poesi - Dokumentation

Denna rapport dokumenterar bilderna som används på webbplatsen, hur de hämtades och instruktioner för framtida användning.

## Nuvarande bilder

Följande bilder finns i projektet:

- `books-placeholder.jpg` - Bild på böcker för "Nya böcker"-sektionen
- `events-placeholder.jpg` - Bild för "Kommande evenemang"-sektionen  
- `news-placeholder.jpg` - Bild för "Boknyheter"-sektionen

## Metod för att hämta bilder

Bilderna hämtades från **Unsplash** (https://unsplash.com), en gratis stockfoto-tjänst som erbjuder högkvalitativa bilder under Unsplash License.

### Process som användes

1. **Sökning efter lämpliga bilder**:
   - Sökningar utfördes på Unsplash med relevanta nyckelord (t.ex. "books", "bookstore", "reading events")
   - Bilderna valdes ut baserat på relevans för projektets tema och kompatibilitet med färgschemat

2. **Nedladdning via terminal**:
   - Bilderna hämtades med PowerShell-kommandot `Invoke-WebRequest`
   - Kommandot användes enligt följande format:
     ```powershell
     cd images
     Invoke-WebRequest -Uri "https://images.unsplash.com/photo-[ID]?w=800&q=80" -OutFile "books-placeholder.jpg"
     ```

3. **Bildparametrar**:
   - Varje bild på Unsplash har ett unikt foto-ID
   - URL-format: `https://images.unsplash.com/photo-[ID]?w=800&q=80`
   - Parametrar som användes:
     - `w=800` - Bredd (800px)
     - `q=80` - Kvalitet (80%)

## Instruktioner för framtida användning

### Metod 1: Via Unsplash webbplats (Rekommenderad metod)

1. Navigera till https://unsplash.com
2. Utför sökning med relevanta nyckelord (t.ex. "books", "bookstore", "reading")
3. Välj en lämplig bild
4. Klicka på "Download free" knappen
5. Spara bilden i `images/` mappen med ett beskrivande filnamn

### Metod 2: Via terminal (PowerShell)

1. Identifiera bild-ID från Unsplash URL:
   - När en bild visas på Unsplash, URL:en har formatet:
     `https://unsplash.com/photos/[BILD-ID]`
   - Eller direktlänk: `https://images.unsplash.com/photo-[ID]`

2. Kör kommandot i terminalen:
   ```powershell
   cd images
   Invoke-WebRequest -Uri "https://images.unsplash.com/photo-[BILD-ID]?w=800&q=80" -OutFile "ditt-bildnamn.jpg"
   ```

3. Exempel på kommando:
   ```powershell
   Invoke-WebRequest -Uri "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80" -OutFile "books-placeholder.jpg"
   ```

### Metod 3: Alternativa bildtjänster

Följande gratis bildtjänster kan också användas:

- **Pexels**: https://www.pexels.com
- **Pixabay**: https://pixabay.com
- **FreeImages**: https://www.freeimages.com

## Bildkrav för projektet

För att säkerställa konsistens och kvalitet bör följande krav uppfyllas:

- **Format**: JPG eller PNG
- **Storlek**: Minst 800px bredd rekommenderas
- **Kvalitet**: Hög kvalitet men optimerad för webb (undvik för stora filstorlekar)
- **Tema**: Bilderna ska passa projektets tema (bokhandel, böcker, evenemang)
- **Färger**: Önskvärt om bilderna matchar projektets färgschema (röd, vit, rosa)

## Licensinformation

Alla bilder från Unsplash är licensierad under **Unsplash License**:
- Gratis att använda för kommersiella och icke-kommersiella ändamål
- Ingen attribuering krävs (men uppskattas)
- Ingen behörighet att sälja bilderna som de är
- Ytterligare information: https://unsplash.com/license

## Best Practices

Följande rekommendationer bör följas vid hantering av bilder:

- **Namngivning**: Använd beskrivande filnamn (t.ex. `books-shelf.jpg` istället för `img1.jpg`)
- **Optimering**: Om bilderna är för stora, använd verktyg som [TinyPNG](https://tinypng.com) för komprimering
- **Konsistent stil**: Välj bilder med liknande stil och känsla för enhetlig design
- **Alt-texter**: Lägg alltid till beskrivande alt-texter i HTML när bilderna används

## Bildanvändning i projektet

Bilderna implementeras i `index.html` enligt följande:

```html
<img src="images/books-placeholder.jpg" alt="Bild på nya böcker i bokhandeln Pärmar & Poesi" />
<img src="images/events-placeholder.jpg" alt="Bild från ett evenemang i Pärmar & Poesi" />
<img src="images/news-placeholder.jpg" alt="Bild som visar boknyheter från Pärmar & Poesi" />
```

CSS-styling för bilderna definieras i `scss/main.scss`:
- Max-höjd: 250px
- Object-fit: cover (bilderna täcker utrymmet)
- Border-radius: 6px

## Sammanfattning

Bilderna för projektet hämtades från Unsplash med hjälp av PowerShell-kommandon. Processen dokumenteras för att underlätta framtida uppdateringar och underhåll av bildmaterialet. Alla bilder följer projektets krav och är licensierad för användning i projektet.
