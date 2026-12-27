# Rymdfärd

Öppna **[dist/Rymdfärd.html](dist/Rymdfärd.html)** i en webbläsare för att spela direkt. Grafik, ljudeffekter, VT323 och frågorna ingår i filen.

## Spela

Välj **Svenska** eller **English** vid första besöket. Webbläsaren kommer ihåg ditt val om den tillåter lokal lagring. Du kan byta språk med jordgloben eller via inställningarna under en omgång. Poäng och inmatad text finns kvar och klockan fortsätter gå.

Startskärmen visar Dagens uppskjutning #161. Välj **Obegränsat** under startknappen för Uppskjutning 1. Båda använder samma sju testfrågor och kan spelas om.

Högtalaren uppe till höger slår av och på ljudeffekterna. Ljudet är på från början och webbläsaren sparar ditt val. Du hör en kort signal när 6 respektive 3 sekunder återstår. En stigning, en miss och en Supernova har olika ljud.

Läs frågan i tre sekunder och skriv ett svar inom 25 sekunder. Tryck Enter eller **Tänd** för att svara. Bekräfta ett rättningsförslag med ett tryck till. Klockan fortsätter i menyn. Efter ett svar väntar spelet tills du trycker på **Stig** eller Enter.

**Gå i omlopp** öppnar flygloggen efter sista frågan. Klicka på en frågerad för att se facit. **Kopiera resultat** tar med läge, omgång, totalpoäng och sju rutor. Svaren följer inte med.

## Underlag

Spelreglerna kommer från [docs/Rymdfärd.md](docs/Rymdfärd.md). Avsnitt 06 anger ämnen och exempel. Frågorna har formulerats på svenska och det kompletterande facit i [data/questions.json](data/questions.json) är ett eget urval. `aliases` ger direkt träff, `suggestions` kräver bekräftelse och `fact` visas vid 100 poäng.

Engelska namn i [data/en-answers.json](data/en-answers.json) och de svenska motsvarigheterna ger samma poäng oavsett valt språk. Frågor, faktatexter och gränssnitt finns i [language.js](language.js). Höjdmarkörer och poängnivåer finns i [game.js](game.js).

Spelet körs lokalt. Inställningar och raketfärg sparas i webbläsaren om den tillåter det. Inget konto, ingen daglig frågerotation och ingen serverbaserad resultattavla ingår.

## Utveckling

Starta en lokal server från projektmappen med Python 3 och öppna [spelet på port 5173](http://127.0.0.1:5173/).

```powershell
python -m http.server 5173 --bind 127.0.0.1
```

Kör `python build.py` efter ändringar för att uppdatera den fristående HTML-filen. Ändra källfilerna i projektroten, `assets` och `data`.

Enhetstesterna körs med `node tests/game.test.mjs` utan externa paket. Webbläsartesterna kräver Chrome, Node.js och Playwright. Kör `npm install` och sedan `npm run test:browser` medan den lokala servern är igång. Testerna spelar referensfärden på 345 km och en perfekt runda på 700 km. Den perfekta rundan läses från den fristående filen utan nätverk.

Typsnittet VT323 distribueras med [SIL Open Font License](assets/OFL.txt).
