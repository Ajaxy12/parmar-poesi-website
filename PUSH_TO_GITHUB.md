# GitHub Repository Setup - Dokumentation

Denna rapport dokumenterar processen för att skapa ett GitHub repository och pusha lokal kod till GitHub för Pärmar & Poesi webbplatsprojektet.

## Steg 1: Skapa nytt repository på GitHub

För att skapa ett nytt repository på GitHub:

1. Navigera till https://github.com/new
2. Fyll i följande information:
   - Repository name: `parmar-poesi-website` (eller valfritt namn)
   - Description: "Webbplats för Pärmar & Poesi - lokal bokhandel"
   - Välj Public eller Private
   - **VÄLJ INTE** "Initialize this repository with a README" (projektet har redan en README-fil)
3. Klicka på "Create repository"

## Steg 2: Koppla lokalt repository till GitHub

Efter att repositoryt skapats på GitHub, körs följande kommandon i terminalen:

```bash
# Lägg till remote repository (ersätt YOUR_USERNAME med GitHub-användarnamn)
git remote add origin https://github.com/YOUR_USERNAME/parmar-poesi-website.git

# Pusha till GitHub
git push -u origin main
```

Om SSH används istället för HTTPS:
```bash
git remote add origin git@github.com:YOUR_USERNAME/parmar-poesi-website.git
git push -u origin main
```

## Alternativ: Använd GitHub CLI

Om GitHub CLI är installerat kan repositoryt skapas direkt via kommandorad:

```bash
gh repo create parmar-poesi-website --public --source=. --remote=origin --push
```

## Implementerad lösning

För detta projekt användes GitHub CLI för att skapa repositoryt och pusha koden:

1. **Autentisering**: GitHub CLI var redan autentiserad med kontot Ajaxy12
2. **Repository skapning**: Repositoryt skapades med kommandot:
   ```bash
   gh repo create parmar-poesi-website --public --description "Webbplats för Pärmar & Poesi - lokal bokhandel med HTML, CSS, SASS och Tailwind" --source=. --remote=origin --push
   ```
3. **Resultat**: Repositoryt skapades på https://github.com/Ajaxy12/parmar-poesi-website

## Nästa steg efter push

Efter att koden pushats till GitHub:
- Koden är synlig på GitHub
- Länken till repositoryt kan delas
- Ytterligare utveckling kan fortsätta med `git push` kommandon

## Repository information

- **Repository URL**: https://github.com/Ajaxy12/parmar-poesi-website
- **Branch**: main
- **Licens**: MIT License
- **Status**: Public repository
