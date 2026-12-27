# Rymdfärd

**Granskning och spelspecifikation · 24 december 2026**

## 01 Från startrampen till 345 km

Raketen står på startrampen. Ovanför den syns först moln, sedan en tunn ljusbåge och längst upp en mörk stjärnhimmel. Du får sju frågor. Ju ovanligare svar du hittar, desto högre stiger raketen.

**1 poäng = 1 km.** Färden börjar på **0 km**. Sju svar värda 100 poäng vardera tar dig till **700 km**. En miss lämnar raketen på samma höjd.

### Testomgången i Obegränsat · Uppskjutning 1

**345 av 700 poäng** · Sex träffar på sju frågor · Slutbetyg **Komet**

| Flygkurva | Start | F1 | F2 | F3 | F4 | F5 | F6 | F7 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Poäng för svaret | – | 10 | 30 | 0 | 100 | 60 | 60 | 85 |
| Höjd i km | 0 | 10 | 40 | 40 | 140 | 200 | 260 | **345** |

På fråga 3 ligger flygkurvan kvar på 40 km. På fråga 4 stiger den 100 km i ett enda steg. Raketen passerar Kármán-linjen. Hundrapoängssvaret gör den gyllene resten av färden.

Måtten, gästomgången och de 6 337 svarsraderna kommer från granskningen av originalspelet. Skärmtexterna, rymdmotiven och höjderna beskriver hur **Rymdfärd** ska fungera.

### Innehåll

| Avsnitt 02–08 | Avsnitt 09–14 |
| --- | --- |
| [02 Startskärmens mått](#02-startskärmens-mått) | [09 Resultat och delning](#09-resultat-och-delning) |
| [03 Färger, text och rörelse](#03-färger-text-och-rörelse) | [10 Meny och inställningar](#10-meny-och-inställningar) |
| [04 Timer och inmatning](#04-timer-och-inmatning) | [11 Teman och betalväggar](#11-teman-och-betalväggar) |
| [05 Poäng och rättning](#05-poäng-och-rättning) | [12 Rymdstafett](#12-rymdstafett) |
| [06 Testets sju svar](#06-testets-sju-svar) | [13 Konto, vänner och sviter](#13-konto-vänner-och-sviter) |
| [07 Alla sju facit](#07-alla-sju-facit) | [14 Metod och källor](#14-metod-och-källor) |
| [08 Rymdens 21 höjdmarkörer](#08-rymdens-21-höjdmarkörer) | |

> Avsnitt 05 och 06 avslöjar svar ur testomgången. Dagens uppskjutning lämnades orörd.

## 02 Startskärmens mått

### Från marken till stjärnhimlen

Längst ned står raketen med nosen uppåt. Startknappen ligger framför startrampen. Blicken följer raketen upp genom atmosfären till loggan mot stjärnhimlen. Två uppåtriktade trianglar på knappen visar färdriktningen.

### Layout på dator

Alla mått anges i CSS-pixlar. Placeringarna i översikten räknas från testfönstrets övre vänstra hörn.

| Område | Mått eller läge | Innehåll |
| --- | --- | --- |
| Testfönster | 1 363 × 936 px | Hela vyn i Chrome. |
| Spelyta | 1 003 × 846 px | Centrerad mellan två annonsfält. |
| Annonsfält på sidorna | 180 px per sida | Ett till vänster och ett till höger om spelytan. |
| Övre delen | Ovanför atmosfärens ljusbåge | Mörk rymd, stjärnor och loggan **RYMDFÄRD**. Under loggan står **DAGENS UPPSKJUTNING** och regelraden *Sju frågor. Ju ovanligare svar, desto högre når du.* |
| Atmosfärens ljusbåge | Cirka 516 px från överkanten | En rörlig ljuslinje skiljer stjärnhimlen från den ljusare delen av atmosfären. Måttet avser en stillbild. |
| Nedre delen | Under ljusbågen | Moln, mark, starttorn och raket. Reglagen ligger framför motivet. Startrampen och startknappen ligger längst ned. |
| Nedre annonsfält | 90 px högt | Under spelytan. |

### Knappar och genvägar

| Del | Mått | Placering och innehåll |
| --- | --- | --- |
| Meny | 44 × 44 px | Uppe till vänster, 185 px från fönstrets vänsterkant. |
| Ljud, kugghjul och tröja | 34 × 26 px vardera | Tre rutor till höger med 6 px mellanrum. Tröjan öppnar hangaren. |
| Regler | 600 × 21 px | Smal utfällbar rad under raketens nos. |
| Rymdstafett | 340 × 66 px | Vänsterställt kort med gul kapsel, betamärke och spelarantal. |
| Startknapp | 600 × 66 px | Centrerad vid rampen. Knapptexten är **▲ Starta uppskjutningen ▲**. |
| Genvägar | 31 px höga | **Arkiv**, **Teman** och **Obegränsat** till höger om numret på dagens uppskjutning, strax under startknappen. |

### Samtycke och annonser

En vit samtyckesruta täcker mitten av skärmen. Under **Inställningar** kan spelaren avvisa alla valfria kakor. När rutan stängs ligger integritetslänkarna kvar mellan regelraden och flerspelarkortet. Under testet dök en annons upp i nederkant.

[Till innehållet](#innehåll) · [Start][start] · [Integritet][integritet]

## 03 Färger, text och rörelse

Typsnittet är **VT323**. Storlek, bokstavsavstånd och skuggor skiljer loggan, frågorna och poängnivåerna åt.

### Sex grundfärger

| Funktion | Hexkod |
| --- | --- |
| Kontur | `#050A14` |
| Panel | `#101D33` |
| Stödtext | `#7D93B8` |
| Ljus text | `#E8F1FF` |
| Höjd | `#4DE3FF` |
| Poäng | `#FF5D8F` |

### Typografi

Spärrning är det extra avståndet mellan bokstäverna. Alla tre måttkolumner anges i CSS-pixlar.

| Element | Storlek | Radhöjd | Spärrning | Funktion |
| --- | ---: | ---: | ---: | --- |
| Loggans bokstäver | 124 | 111,6 | 4,96 | Bokstäverna rör sig var för sig. |
| Underrubrik | 28 | 42 | 8,4 | Bred, cyan och centrerad. |
| Regelrad | 20 | 30 | 1,6 | Kort förklaring under titeln. |
| Startknapp | 28 | 42 | 3,92 | Ljus text på mörkblå botten. |
| Fråga | 40 | 40,8 | Normal | Vänsterställd med möjlighet till radbrytning. |
| Poängnivå | 44 | 66 | 5,28 | Färgen följer svarets poängvärde. |

### En våg genom åtta tecken

En våg går genom de åtta bokstäverna i **RYMDFÄRD**. Varje bokstav fullbordar en cykel på **3,2 s**. Nästa bokstav börjar **0,18 s** senare. Från första R till sista D blir förskjutningen **1,26 s**. Hela titeln flimrar med en period på **5 s**.

### Två skuggor bakom loggan

Den rosa skuggan ligger 4 px åt vänster och 3 px nedåt. Den cyanblå ligger 4 px åt höger och 3 px uppåt. Ett svagare sken på 30 px mjukar upp kanterna. Tunna vågräta linjer över bilden ger samma intryck som en äldre bildskärm.

| Animering | Tid |
| --- | ---: |
| Flimmer i tre steg | 0,28 s |
| Frågemarkör | 1,4 s |
| Ikon | 2,6 s |
| Startknappens rörelse | 1,9 s per varv |
| Skakning vid 100 poäng | 0,5 s |

### När pekaren går över startknappen

Knappen fortsätter sin rörelse. Ramen växlar från cyan till rosa och glöden ökar från 26 till 34 px. Knappen har en mörk kontur på 3 px, en yttre ram på 6 px och en förskjuten skugga. Hörnradien är 0 px.

[Till innehållet](#innehåll) · [Start][start] · [Omgång 1][omgang]

## 04 Timer och inmatning

### Upp till 28 sekunder per fråga

Först visas frågan i **3 s**. Sedan har spelaren **25 s** på sig att svara. Mellan frågorna väntar spelet på spelaren. En hel uppskjutning har därför ingen fast längd.

| Tid från frågans start | Återstående svarstid | Vad spelaren ser |
| ---: | ---: | --- |
| 0 s | Väntar | Frågekortet kommer in. Förhandsvisningen börjar. |
| 3 s | 25 s | Svarsfältet aktiveras och får fokus. |
| 22 s | 6 s | Första varningen. Klockan är cyan. |
| 25 s | 3 s | Andra varningen. Siffran, ramen och tidslinjen blir rosa. |
| 28 s | 0 s | Spelet skickar in kvarvarande text automatiskt. Ett tomt fält ger en miss. |

### Från fråga till nästa stigning

1. **Förhandsvisning.** Kortet kommer in på 0,7 s inom förhandsvisningens 3 s. Det är 480 px brett och har 26 px luft på varje sida. En lång fråga ökade kortets höjd från cirka 143 till 184 px.
2. **Orientering.** Höjden i kilometer står i cyan till vänster och poängen i rosa till höger. Av sju små rutor är den aktiva rosa, de avklarade gula och de återstående mörka. Även en miss får en gul ruta.
3. **Skrivläge.** Raden rymmer en klocka på 58 px, ett 446 px brett svarsfält och en knapp på cirka 76 px. Knappen **Tänd** är inaktiv så länge fältet är tomt.
4. **Tidspress.** Under de sista sekunderna ökar svepets hastighet från ett varv på 2,4 s till ett varv på 0,7 s. Kanten pulserar var 0,55 s. Färgbytena följer tidslinjen ovan.
5. **Kontroll.** Spelaren skickar svaret med `Enter` eller **Tänd**. Under kontrollen visar knappen tre punkter och menyn är tillfälligt spärrad. Vid ett underkänt svar går det att försöka igen så länge tid finns kvar.
6. **Nästa steg.** När ett svar godkänns stiger raketen och svarsskylten genom poänglinjerna. En mellanbild visar poängen och höjdvinsten. `Enter` eller **Stig** går vidare till nästa fråga. Efter fråga 7 byts **Stig** mot **Gå i omlopp**, som öppnar **Flyglogg** med den höjd spelaren uppnått.

### Menyn ger ingen extra betänketid

I testet öppnades menyn med 15 s kvar. När den stängdes återstod 11 s. `Escape` flyttade tillbaka fokus till svarsfältet. På mellanbilden kan spelaren däremot stanna och läsa utan att nästa klocka startar.

[Till innehållet](#innehåll) · [Omgång 1][omgang] · [Start][start]

## 05 Poäng och rättning

### Vad är ett ovanligt svar?

Varje fråga har ett eget facit. Ett godkänt svar ger mellan 10 och 100 poäng. Höjdvinsten i kilometer är alltid lika stor som antalet poäng för svaret.

### Färgen på nivåns poäng i facit

| Nivå | Poäng | Höjdvinst | Standard | Färgblindhetsläge |
| --- | ---: | ---: | --- | --- |
| Stjärnstoft | 10 | 10 km | `#8FA3C4` | `#D7E1F2` |
| Stjärnfall | 15 | 15 km | `#FF9F43` | `#FFB35C` |
| Asteroid | 30 | 30 km | `#4DE3FF` | `#7DEAFF` |
| Komet | 60 | 60 km | `#FF5252` | `#FF7BAC` |
| Pulsar | 85 | 85 km | `#9D7BFF` | `#BFA7FF` |
| Supernova | 100 | 100 km | `#FFD166` | `#FFE08A` |

Om svarsfältet är tomt när tiden går ut visar en separat mörkgrå rubrik **Miss**. Det ger 0 poäng och 0 km i höjdvinst.

### Fällan med ett smart svar

På frågan om människoapor ger *människa* 15 poäng och nivån **Stjärnfall**. Många kan komma på samma finurliga undantag. *Bonobo* ger 30 poäng och nivån **Asteroid**.

### Varför 100 poäng kan överraska

Utvecklaren väger också in hur roligt det känns att hitta toppsvaret. Det kan därför finnas svar på nivån **Pulsar** som är ännu mindre kända än frågans enda **Supernova**.

### Så byggs facit

Utvecklaren samlar uppgifter från bland annat ordböcker och uppslagsverk, slår ihop poster och rensar listan. För vissa frågor räcker uppgifter om hur ofta ett ord används. För andra kombinerar utvecklaren språkmodeller med manuell granskning.

Rättningen prövar alternativa namn. Ett stavfel kan därför ge ett förslag som ligger nära en annan benämning än den spelaren tänkte på. Även ett rimligt svar kan saknas i facit.

[Till innehållet](#innehåll) · [Omgång 1][omgang] · [Frågor och svar][faq]

## 06 Testets sju svar

### Sju frågor, sex träffar

Testet gjordes som gäst i **Obegränsat · Uppskjutning 1** med rättningsförslag påslagna. Tabellen visar svaren efter rättning. Poängkolumnen gäller den enskilda frågan. Höjden längst till höger är den sammanlagda höjden efter varje svar.

| Fråga | Registrerat svar | Nivå | Poäng | Höjd |
| --- | --- | --- | ---: | ---: |
| Nudelrätt | Ramen | Stjärnstoft | 10 | 10 km |
| Människoapa | Bonobo | Asteroid | 30 | 40 km |
| Rollfigur i en serie | Tomt svar | Miss | 0 | 40 km |
| Varm dryck | Sahlab | Supernova | 100 | 140 km |
| Vinsort | Gewürztraminer | Komet | 60 | 200 km |
| Utrop | Zounds | Komet | 60 | 260 km |
| Land med kust | Guinea-Bissau | Pulsar | 85 | 345 km |
| **Slutresultat** | **6 av 7 gav poäng** | **Komet** | **345** | **345 km** |

### Ett fel följt av ett stavfel

På fråga 2 underkändes först *panda*. En orange rad uppmanade spelaren att försöka igen. Texten stod kvar och klockan fortsatte gå. När spelaren skrev *bonoboo* föreslog spelet **Bonobo**. Ett andra tryck på `Enter` bekräftade förslaget.

### Toppträff efter en rättning

På fråga 4 gav *salep* förslaget **Sahlab**. Det godkända svaret gav 100 poäng. Skärmen skakade i **0,5 s** och en kort faktatext visades. Raketen blev gyllene och behöll färgen resten av färden.

### Två sätt att nå noll sekunder

På fråga 3 var fältet tomt när tiden tog slut. Raketen låg kvar på **40 km**. På fråga 5 stod *gewurztraminer* kvar utan att spelaren tryckte på `Enter`. Spelet skickade in texten automatiskt, visade **Gewürztraminer** med ü och gav 60 poäng.

### Två slags skiljetecken

När spelaren skickade *Zounds!* med **Tänd** registrerades **Zounds**. I **Guinea-Bissau** behöll spelet bindestrecket. Andra ord kan ha egna godkända stavningar och alternativa namn.

[Till innehållet](#innehåll) · [Omgång 1][omgang]

## 07 Alla sju facit

### 6 337 rader i sju facit

Varje rad i ett utfällt facit räknas en gång, även när flera stavningar leder till samma svar. Tabellen visar hur svaren är fördelade i listorna. Spelarnas egna svarsfrekvenser går inte att utläsa här.

### Antal listade svar per poängnivå

| Ämne | 10 p | 15 p | 30 p | 60 p | 85 p | 100 p | Totalt |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Nudelrätter | 9 | 0 | 34 | 111 | 637 | 1 | 792 |
| Människoapor | 3 | 1 | 2 | 12 | 63 | 1 | 82 |
| Rollfigurer | 6 | 0 | 14 | 41 | 346 | 1 | 408 |
| Varma drycker | 3 | 0 | 20 | 64 | 368 | 1 | 456 |
| Vinsorter | 10 | 0 | 20 | 95 | 1 856 | 1 | 1 982 |
| Utrop | 12 | 0 | 467 | 615 | 1 370 | 1 | 2 465 |
| Kustländer | 12 | 0 | 58 | 72 | 9 | 1 | 152 |
| **Samtliga** | **55** | **1** | **615** | **1 010** | **4 649** | **7** | **6 337** |

### Hur stor andel gav 85 poäng?

| Ämne | Andel på nivån Pulsar |
| --- | ---: |
| Nudelrätter | 80,4 % |
| Människoapor | 76,8 % |
| Rollfigurer | 84,8 % |
| Varma drycker | 80,7 % |
| Vinsorter | 93,6 % |
| Utrop | 55,6 % |
| Kustländer | 5,9 % |

### En enda rad gav 15 poäng

Bland de 6 337 raderna gav 4 649 svar **Pulsar** och exakt ett svar **Stjärnfall**. Det fanns bland människoaporna. Alla sju listorna hade var sitt svar på nivån **Supernova**.

[Till innehållet](#innehåll) · [Omgång 1][omgang]

## 08 Rymdens 21 höjdmarkörer

Startrampen på **0 km** är skalans nollpunkt och räknas inte som en av de 21 markörerna. Under stigningen kommer markörerna in upptill och glider nedåt längs skärmens kanter. Mitten av skärmen hålls fri för frågekortet.

Visa varje markör som raketen når eller passerar, i stigande höjdordning. På fråga 4 i testet går färden från 40 till 140 km. Då visas mesosfären, meteorspåret, de nattlysande molnen, Kármán-linjen och norrskenet i tur och ordning. Vid en miss står skalan stilla.

### Skala i kilometer

Höjden anger när texten visas. Markörerna beskriver både sådant som raketen passerar och sådant som syns eller sänder en signal på avstånd.

| Nr | Höjd | Markör | Text längs skärmkanten |
| ---: | ---: | --- | --- |
| 1 | 2 km | Molngränsen | Starttornet försvinner bland molnen. |
| 2 | 10 km | Trafikflyg | Ett flygplan ritar ett vitt streck över himlen. |
| 3 | 20 km | Stratosfären | Ovanför molnen mörknar det blå. |
| 4 | 33,2 km | Väderballong | En liten mätsond dinglar under ballongen. |
| 5 | 50 km | Mesosfären | Här börjar nästa lager av atmosfären. |
| 6 | 70 km | Meteorspår | Ett ljusstreck glöder till och slocknar. |
| 7 | 82 km | Nattlysande moln | Solen lyser ännu på tunna slöjor av is. |
| 8 | **100 km** | **Kármán-linjen** | **Du passerar gränsen till rymden!** |
| 9 | 140 km | Norrsken | Ett band av ljus vecklar ut sig över jordens pol. |
| 10 | 180 km | Låg omloppsbana | Här går några av de lägsta satellitbanorna. |
| 11 | 200 km | Jordens nattsida | Städerna lyser som stjärnor under dig. |
| 12 | 260 km | Forskningssatellit | Två solpaneler fälls ut som vingar. |
| 13 | 300 km | Gryningslinjen | En smal solrand följer jordens krökning. |
| 14 | 380 km | Lastkapsel | En leverans är på väg till rymdstationen. |
| 15 | **400 km** | **Internationella rymdstationen (ISS)** | **Stationens långa solpaneler glänser i solen.** |
| 16 | 450 km | Polarbana | En satellit korsar din kurs på väg mot nordpolen. |
| 17 | **483 km** | **Rymdteleskopet Hubble** | **Hubble har blicken riktad mot en fjärran galax.** |
| 18 | 550 km | Satellittåg | En rad ljuspunkter rör sig i samma takt. |
| 19 | 600 km | Signal från geostationär bana | En satellit högt över ekvatorn svarar. |
| 20 | 650 km | Månen i sikte | Månskäran stiger över jordens kant. |
| 21 | **700 km** | **Mot djuprymden** | **Perfekt färd! Djuprymden breder ut sig framför dig.** |

### Den gula linjen visar var testfärden slutade

På höjdskalan till höger ökar värdena uppåt. Avståndet är cirka **200 px per 10 km**. I översikten står 0 km längst ned och 700 km längst upp, med ett huvudstreck för varje hundratal kilometer. Väderballongen på 33,2 km och lastkapseln på 380 km ligger vid samma två referenspunkter som användes när skalan mättes.

Den gula linjen ligger på **345 km**, mellan gryningslinjen och lastkapseln. I testet passerade raketen 13 av 21 markörer.

### Vad som syns på avstånd

Spelet placerar ISS och Hubble på ungefärliga banhöjder. Deras verkliga banhöjder varierar. Vid 600 km tar raketen emot en signal från en satellit i geostationär bana, cirka 35 786 km över ekvatorn. Vid 650 km syns månen på avstånd. Vid 700 km ser spelaren ut mot djuprymden från låg omloppsbana runt jorden.

[Till innehållet](#innehåll) · [Start][start] · [Omgång 1][omgang] · [Källor till höjderna](#källor-till-höjderna)

## 09 Resultat och delning

### Tre sätt att läsa resultatet

**345 poäng** ger slutbetyget **Komet** och en sluthöjd på **345 km**. Resultatet var högre än **92 %** av förstaförsöken i den granskade omgången. Betyget följer fasta gränser. Placeringen beror på hur andra spelade just den omgången.

### 1. Fasta betygsgränser för totalpoäng

| Totalpoäng | Slutbetyg | Vad det betyder för testet |
| ---: | --- | --- |
| 0–150 | Stjärnstoft | Första betyget gäller även vid noll. |
| 151–250 | Asteroid | Samma namn som ett svar på 30 poäng. |
| 251–350 | Komet | 345 poäng ligger nära den övre gränsen. |
| 351–449 | Pulsar | Nästa möjliga poängsumma över 350 är 355. |
| 450–700 | Supernova | Toppbetyget börjar vid 450. En perfekt färd kräver 700. |

Betygsfältet visar graderingarna 0, 150, 250, 350, 450 och 700. En markör visar spelarens totalpoäng. **Stjärnfall** används bara för ett enskilt svar på 15 poäng. Därför finns sex svarsnivåer och fem slutbetyg.

### 2. Jämförelse med andra

En cyan kurva täcker 0–700 poäng. En rosa punkt och ett lodrätt streck markerar spelarens placering. För **Obegränsat · Uppskjutning 1** räknas bara första försöket för varje spelare i den omgången.

### 3. En stapel per fråga

I **Flyglogg** står sju raketikoner på en gemensam startlinje. Etiketten **0 km** ligger längst ned. Staplarna växer uppåt till högst **100 km** och visar höjdvinsten för varje svar. Testets tredje stapel stannar vid startlinjen och den fjärde når hela vägen upp. Den sammanlagda höjden står bredvid totalpoängen.

### Vad som går att öppna och dela

En tryckning på en frågerad öppnar ett 288 px högt facit med egen rullning. Ett plus blir ett minus. Svaren med högst poäng visas först. Spelarens svar markeras och vissa svar får en extra förklaring. När spelaren öppnar en ny fråga stängs den förra.

### Kopian avslöjar inga svar

En bock bekräftar kopieringen. Urklippet innehåller spelläge, omgångsnummer, poäng och sju symboler i frågornas ordning. I standardläget utelämnas svarstext, länk och placering. Knappen kopierar resultatet utan att publicera det.

[Till innehållet](#innehåll) · [Omgång 1][omgang]

## 10 Meny och inställningar

### Nio val och fem reglage

Menyn öppnas mitt på skärmen och mäter **430 × 834 px** i testfönstret. Samma meny går att öppna medan en fråga pågår. Under den korta svarskontrollen är den spärrad.

### Menyns ordning

| Vänster kolumn | Höger kolumn |
| --- | --- |
| Dagens uppskjutning | Obegränsat |
| Rymdstafett | Arkiv |
| Temapaket | Min rymdfärd |
| Vänner | Inställningar |
| Frågor och svar | |

Varje menyval mäter **181 × 78 px**. Mellan rutorna är det **16 px**. Rosa markerar det aktuella valet. Under de nio rutorna ligger två breda länkar, **Butik** och **Prova Chainle**. Båda öppnas i en ny flik.

### Kugghjul och tröja

Kugghjulet öppnar **Inställningar**. Tröjan öppnar **Hangar**, där spelaren väljer farkost. Båda fönstren är rullbara och mäter **430 × 720 px**. Stängkrysset får fokus först. `Escape` ger tillbaka fokus till den knapp som öppnade fönstret.

I hangaren visas farkosterna två och två. Grått markerar låsta farkoster och cyan visar spelarens val.

### Reglage

| Reglage | Vid start | Vad som ändras |
| --- | --- | --- |
| Energisparläge | Av | Förenklar grafiken och minskar bakgrundens rörelser. |
| Färgblindhetsläge | Av | Ger ljusare text och tydligare färgskillnader enligt tabellen i avsnitt 05. |
| Rättningsförslag | På | Låter spelaren godkänna en föreslagen rättning innan svaret räknas. |
| Rensa underkända svar | Av | Tömmer fältet när spelet underkänner ett svar. |
| Dela länk | Av | Lägger till en länk i det kopierade resultatet. |

### Svarsfältets inställningar

Fältet tillåter högst **256 tecken**. Webbläsarens stavningskontroll, automatiska rättning, automatiska stora begynnelsebokstav och förslag på tidigare inmatningar är avstängda. Sidan begär en returknapp med funktionen **Skicka** (`enterkeyhint="send"`). Spelets egen rättning fungerar separat.

### Ljud och extra länkar

Ljudet är på från början. Ett klick på högtalaren byter ljudvågorna mot ett kryss och ändrar knappens namn för skärmläsare. I testet återställdes ljudet efter kontrollen. Inställningarna länkar även till kontot, återställning av köp, integritet, frågor och svar samt spelets Instagramkonto.

[Till innehållet](#innehåll) · [Start][start] · [Omgång 1][omgang] · [Frågor och svar][faq]

## 11 Teman och betalväggar

### Fyra teman för uppskjutningen

Alla spelare får samma sju frågor i **Dagens uppskjutning**. Vid granskningen visades nummer **161**. Den lämnades orörd. Testet gjordes i **Obegränsat** och omfattade även temaväljaren.

### Obegränsat och arkivet

Den första uppskjutningen är gratis. Väljaren visar **76 numrerade rutor** och en oändlighetssymbol i **sex kolumner**. Rosa markerar den aktuella uppskjutningen. Spelaren kan välja omspel. Enligt spelreglerna sparas det bästa resultatet.

### Temaväljaren

Fyra kort med **30 omgångar vardera** ligger i en kolumn. Varje kort är 460 px brett och mellanrummet är 24 px. Höjden är cirka 270 px, eller 315 px med betaremsan. Länken ligger till höger. Ett femte kort aviserar ett kommande musiktema.

### Vad som ändras med varje tema

| Temapaket | Räknare vid start | Motiv och rörelse |
| --- | --- | --- |
| Ord och språk | Sida 1 · ord | **Stjärnlexikonet** är en linjerad bok med mittveck, fjäderpenna och en liten pappersraket som lyfter från sidan. Färgerna är mörkblått, guld och rostbrunt. Tröjknappen saknas här. Kapitel två gick att öppna i den kostnadsfria betan. |
| På bio | 0 kvarter | En väg mellan palmer leder till en upplyst studioport. Bakom porten står en filmraket på sin ramp. Neon, strålkastare, stjärnor och månen syns samtidigt. En liten bil rör sig i en cykel på 2,4 s. |
| Sport | 0 yard | **Startfemman** visar en mörk baskethall med vimplar, gyllene korg och upplyst spelartunnel. En astronaut går ut genom tunneln mot raketen och tar ett steg var 0,6 s. |
| Geografi | 0 km | Ett orange tält vid uppskjutningsbasen står på en böjd jordglob. Kontinenter och en stjärnhimmel ramar in astronauten på väg mot starttornet. Figuren tar ett steg var 0,6 s. |

### Var betalväggen visades

Vid granskningen kostade **Obegränsat** 5 USD som engångsköp. Arkivlänken ledde till samma låsta vy. Vid omgång två krävde film, sport och geografi en separat upplåsning för 5 USD per temapaket.

Enligt **Frågor och svar** tar ett köp bort annonser på hela sajten. Köp kan återställas med ett länkat Google-konto eller en upplåsningslänk. Inget köp gjordes under testet.

[Till innehållet](#innehåll) · [Temapaket][paket] · [Språk][sprak] · [Film][film] · [Sport][sport] · [Geografi][geografi] · [Obegränsat][obegransat] · [Arkiv][arkiv] · [Återställning][aterstallning] · [Frågor och svar][faq]

## 12 Rymdstafett

En gul kapsel svävar i viloläge ovanför en månbas. Stjärnstoft passerar genom ljuskäglorna från landningsplatsen. Bland kratrarna syns antenner och stenar. I lobbyn ligger spelvalen till vänster och de öppna rummen till höger.

### Val i betaversionen

| Del | Funktion |
| --- | --- |
| Spelarens val | Ett smeknamn på högst 16 tecken och nio möjliga farkoster. Samma upplåsningar som i hangaren avgör vilka spelaren kan välja. |
| Gruppstorlek | Duell, tre spelare, 4–6 eller 8–10. Läget 4–6 är förvalt. Spelaren kan välja snabbspel eller spela om rankingpoäng. |
| Värd och gäst | Offentligt rum är förvalt. I testet gick det att växla till privat och tillbaka. Ett tomt kodfält spärrar knappen **Anslut**. |
| Offentliga rum | Vid granskningen syntes 50 rum med fyrteckenskod, antal deltagare och status. Vissa väntade på spelare och andra hade redan börjat. |

### Varför nästa spelare ibland får mer tid

Rummet delar en dold klocka som börjar på **10–30 s**. Ett godkänt svar skickar kapseln vidare med den tid som återstår. Om mindre än **8 s** återstår vid bytet höjs tiden till **8 s**. Efter en explosion startar en ny klocka.

### Räkneexempel

| Start | Efter 9 s | 10 s senare | Vid bytet |
| --- | --- | --- | --- |
| **24 s** | **15 s** | **5 s** | **8 s** |
| Slumpad tid | Kapseln går vidare | Nästa svar kommer | Tiden höjs till åtta sekunder |

### Vad spelarna försöker göra

Svara innan kapseln exploderar. Samma svar får bara användas en gång per fråga. Ovanliga svar tar dig närmare ett extra hjärta. Den som är kvar sist vinner.

Utvecklaren påpekar att nätfördröjning kan få ett byte att se sent ut. Lobbyn var öppen när den granskades, även om **Frågor och svar** fortfarande beskrev läget som kommande. Testet omfattade lobbyn och reglerna. Inget rum skapades eller besöktes. Tiderna ovan är ett räkneexempel.

[Till innehållet](#innehåll) · [Flerspelarlobby][stafett] · [Frågor och svar][faq]

## 13 Konto, vänner och sviter

### Vad följer med till nästa uppskjutning?

Efter testet visade gästens flyglogg en avslutad omgång i **Obegränsat**, noll dagliga uppskjutningar och noll dagar i följd. Den som spelar **Dagens uppskjutning** flera dagar i följd låser upp fler farkoster i hangaren.

### Fyra siffror i Min rymdfärd

Profilsidan har en **760 px** bred huvuddel och en rubrik på **72 px**. Spelaren kan följa fyra värden på sidan.

- Pågående svit
- Längsta svit
- Antal dagliga uppskjutningar
- Bästa dagspoäng

### Ny dag klockan 06 i december

Speldygnet börjar vid midnatt i amerikansk östkusttid. Det motsvarar klockan 06.00 i Sverige i december. Spelaren förlänger sviten genom att spela dagens omgång varje dag. Omspel i arkivet räknas inte.

### När farkosterna låses upp

| Dagar i följd | Farkost | Dagar i följd | Farkost | Dagar i följd | Farkost |
| ---: | --- | ---: | --- | ---: | --- |
| Start | Raketen | 5 | Asteroiden | 14 | Kometen |
| 30 | Pulsaren | 45 | Skuggraketen | 60 | Kristallsonden |
| 75 | Retrokapseln | 100 | Solseglaren | 150 | Stjärnkryssaren |

I december bär startraketen en röd tomteluva på nosen. Testet använde den farkost som var upplåst från början.

### Vad sparas och vad delas?

#### På enheten och servern

Webbläsaren sparar bland annat pågående uppskjutning, vald farkost och inställningar. Servern rättar svaren och sparar slutpoängen med ett slumpat spelar-id. Gästens svar i den dagliga omgången raderas efter kontrollen. Svaren i gratisövningen sparas för att förbättra poängsättningen.

#### Vid inloggning med Google

Spelaren kan importera gästhistoriken. Överlappande omgångar räknas en gång och bästa poängen sparas. Avslutade spel och svar kan sedan visas på andra enheter. Pågående omgångar och lokala inställningar stannar på den ursprungliga enheten.

#### Vänner ser mer än den kopierade resultatraden

Vänsidan kräver inloggning. Enligt integritetstexten får vänner se dagens poäng och normalt även spelarens svar när de själva har spelat klart. Spelaren kan stänga av svarsdelningen, byta inbjudningslänk och blockera andra spelare. I Discord finns ett separat val för att dela svar i en kanal. Det är avstängt från början.

[Till innehållet](#innehåll) · [Profilsida][profil] · [Vänner][vanner] · [Integritet][integritet]

## 14 Metod och källor

### Så granskades spelet

Underlaget är detaljstudien av [Krillion.io][start] från den 24 december 2026. I en intervju med *Fast Company* berättar utvecklaren kp att frågorna inspirerades av tv-programmet *Pointless* och att spelets ursprungliga bildidé kom från ett nätmeme.

I **Rymdfärd** bildar poängen en stigande höjdkurva. Skalan har räknats om till kilometer. Alla värden från testomgången bygger på samma sju registrerade svar. Rymdversionen är en specifikation och har inte provspelats separat.

### Tre typer av underlag

| Nr | Underlag | Genomförande |
| ---: | --- | --- |
| 1 | Speltest på dator | Den första omgången i det obegränsade läget spelades som gäst i ett Chrome-fönster på 1 363 × 936 CSS-pixlar. Synliga element, typografi, färger och animationer mättes. Layoutöversikten är förenklad. |
| 2 | Kontroll av facit | En fråga öppnades i taget. Antalet rader jämfördes med summan av raderna i varje poänggrupp. Stavningsvarianter som leder till samma rad räknades en gång. |
| 3 | Dokumentation | Utvecklarens beskrivningar förklarar hur svar väljs, hur klockan i flerspelarläget fungerar och vad som sparas på ett konto. Granskningen gav ingen insyn i serverkoden eller databasen. |

### Mobilvyn i publicerade bilder

Tickle dokumenterade sajten i ett mobilstort fönster den 28 november 2026. På bilderna ligger rubriken **Frågor och svar** under loggan. På köpsidan ligger spelfiguren, priset och knappen centrerade i en kolumn. I rymdversionen har farkosten samma plats. Inget mobilt tangentbord testades.

### Vad som ligger utanför testet

Ingen loggade in, genomförde ett köp eller deltog i en flerspelarmatch under granskningen. Ljudknappen testades utan att ljuden bedömdes. Antal rum, annonser, priser, frågeinnehåll och utseende kan ändras över tid.

Enligt originalspelets integritetssida står Vercel för driften, Neon för databasen, Firebase för inloggning, Stripe för betalningar och Mediavine för annonser. Instagramlänken i originalspelets inställningar går till [@youareoneinakrillion](https://www.instagram.com/youareoneinakrillion/).

### Öppna källorna

Länkarna nedan och i slutet av varje avsnitt går till originalspelet och det underlag som användes i granskningen. I tabellen används rymdversionens svenska namn på motsvarande vyer.

| Källa | Innehåll | Källa | Innehåll |
| --- | --- | --- | --- |
| [Start][start] | Dagligt spel | [Rymdstafett][stafett] | Lobby och spelval |
| [Omgång 1][omgang] | Testomgången | [Vänner][vanner] | Inloggningskrav |
| [Frågor och svar][faq] | Poäng och regler | [Återställning][aterstallning] | Tidigare köp |
| [Integritet][integritet] | Lagring och delning | [Arkiv][arkiv] | Gamla omgångar |
| [Profilsida][profil] | Sviter och farkoster | [Fast Company][intervju] | Intervju med kp den 24 november |
| [Temapaket][paket] | Spelvärldar | [Tickle][mobil] | Mobilbilder den 28 november |

### Källor till höjderna

- [NASA om atmosfärens lager och Kármán-linjen](https://science.nasa.gov/earth/earth-atmosphere/earths-atmosphere-a-multi-layered-cake/) beskriver övergången från moln och stratosfär till rymden.
- [ESA om den internationella rymdstationen](https://explorationscience.esa.int/platforms/international-space-station/) anger ISS genomsnittliga banhöjd.
- [NASA om Hubble](https://science.nasa.gov/mission/hubble/overview/hubble-by-the-numbers/) ger referenshöjden för teleskopet.
- [ESA om omloppsbanor](https://www.esa.int/Enabling_Support/Space_Transportation/Types_of_orbits) beskriver låg omloppsbana, polarbana och geostationär bana.
- [NASA om månen](https://science.nasa.gov/moon/facts/) anger avståndet mellan jorden och månen.

[Till innehållet](#innehåll)

[start]: https://krillion.io/
[omgang]: https://krillion.io/unlimited/classic?game=1
[faq]: https://krillion.io/faq
[integritet]: https://krillion.io/privacy
[profil]: https://krillion.io/account
[paket]: https://krillion.io/packs
[stafett]: https://krillion.io/party
[vanner]: https://krillion.io/friends
[aterstallning]: https://krillion.io/restore
[arkiv]: https://krillion.io/archive
[sprak]: https://krillion.io/lexicon
[film]: https://krillion.io/movies
[sport]: https://krillion.io/sports
[geografi]: https://krillion.io/geography
[obegransat]: https://krillion.io/unlimited/classic
[intervju]: https://www.fastcompany.com/91647974/krillion-is-hooking-gen-z-and-gen-alpha-heres-what-you-need-to-know-about-the-viral-word-game
[mobil]: https://tickle.io/blog/krillion-unlimited
