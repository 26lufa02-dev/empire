# EMPIRE – Gold Edition 6.3

Et fiktivt økonomispill. Alle beløp, selskaper og finansmarkeder er spillets egne simuleringer; ingen ekte penger, reklame, kjøp i appen eller betalingsfunksjoner.

## Nytt i 6.3 – Executive & Community Edition

- Frivillig delegert drift mellom økter. Maks 48 timer fravær gir maksimalt en halv simulert måneds drift. Kun aktive, delegerte selskaper. Kontantreserve, løpende driftskostnader, skatt og forholdsmessig vedlikehold inngår. Ingen spillmåneder, markedspriser, utbytte eller avtaler endres. Rapporter om inntekter, utgifter og nettoresultat ved retur.
- Original bakgrunnsmusikk og forskjellige knappelyder; separate voluminnstillinger og lydtest i Profil. Brukerens klikk aktiverer lyd. Lyd stopper når appen skjules.
- Frivillig offentlig spillerrangering med generert fiktivt konsernnavn, nettoformue, antall selskaper, spillmåned, liga og oppdateringsdato. Ingen ekte navn eller e-post. En lokal pseudonym identitet og en hemmelig redigeringsnøkkel brukes for å oppdatere eller fjerne egen score; ikke slett nettleserdata før du eventuelt fjerner scoren. Ingen automatisk publisering. Scores er uverifiserte fordi spillet lagres lokalt. Rangeringen krever nett, øvrig spill fungerer uten.
- Analytics 1.2: dagens besøk, dagens spilløkter, aktive minutter per registrert besøk, aktive dager, forholdstall, toppdag, detaljert dagstabell og oversikt over frivillig publiserte konserner.
- Ingen nye betalte tjenester; den eksisterende Supabase-gratisplanen brukes. Gratisplanens kvoter gjelder.

## Beholdt fra 6.2 – Executive Edition

- Kontrollsenter med visuelle inntekter, kostnader, skatt, likviditetsreserve, driftsmargin og oversikt over de siste seks avsluttede spillmånedene.
- Driftsanalyse: kapasitet, etterspørsel og kapasitetsutnyttelse basert på den faktiske spillmotoren. Forklarer flaskehalsen i hvert selskap.
- Beslutningslaboratorium: sammenlign ansettelse, nedbemanning, utvidelse, reparasjon, fornyelse og alternative strategier. Hvert tiltak vises med engangskostnad og estimert konsernresultat. Ingen valg gjennomføres før bekreftelse.
- Scenarioanalyse i Bank og Oversikt: test redusert etterspørsel med 5, 15 eller 30 prosent. Simuleringen endrer ikke lagringen, markedet eller spilltiden.
- Søk, filtrering og sortering av selskaper. Ny bransjefordeling, største enkeltposisjon og sortering på børsen.
- Polert grensesnitt, bedre kontrast, målere, grafer og knappfokus.
- Ingen ny spillerkonto. Eksisterende aggregert statistikk er uendret. Den nye frivillige rangeringen lagrer separat en publisert score og fiktiv identitet.

## Beholdt fra 6.1

- Frivillig, aggregert statistikk med valg på startsiden, oversikten og Profil. Ingen konto, navn, spiller-ID eller spillagring sendes.
- Dagsdata i Supabase: åpninger, spilte økter, kjøp/etablering, bruk av faner, fremdriftsnivå og anslåtte aktive minutter. Spillere kan avslå eller trekke tilbake valget.
- Det er ikke mulig å telle unike personer, og eldre spilløkter kan ikke gjenopprettes. Tall kan mangle ved frakoblet bruk eller avslag, og åpne tellepunkter kan manipuleres.

## Beholdt fra 6.0

- Ny svart/gull-forside med bysilhuett og symboler. Eksisterende spillere ser egen konsernverdi når de åpner startsiden fra Profil.
- Tydelig knapprespons med visuelt trykk, registrert valg og egen bekreftelse på lagrede endringer. Feilmeldinger vises separat.
- Samlet aksjeportefølje på tvers av alle eide selskaper. Graf for markedsverdi og netto investerte beløp, perioder på 6, 12 og 36 måneder eller hele den registrerte perioden (opptil 240 måneder). Fordeling, utbytte, nettoresultat med gebyr og filter for egne aksjer.
- Kompakte aksjekort med små kursgrafer og kursendring. Månedsrapport med grafisk oversikt over inntekter, kostnader og resultat.
- Beholder alle 14 bransjene, 8 markeder, eiendom, selskapsstyring, fusjoner, oppkjøp, finansiering, makroøkonomi, ledelse, konsernstruktur, verdenskart, hovedkontor, karriere og 64 samlermål.
- Syvtrinns omvisning og spillhåndbok fra 5.0. Før/etter-analysen viser konsekvenser av blant annet landbytte, ansettelse, strategi og fusjon før bekreftelse. Estimatene er basert på gjeldende simulert marked; fremtidig utvikling kan avvike.
- Innlogging, e-post, SMS og skybackup er fortsatt ikke inkludert.

## Oppdater fra 6.2 (eller eldre)

1. Åpne det gamle spillet og eksporter gjerne en sikkerhetskopi via **Profil → Eksporter**. Behold den på enheten.
2. Pakk ut ZIP-filen i Filer på iPhone eller på PC-en.
3. Åpne mappen **01-Spillet** og last opp filene inni den til samme GitHub-repository, i roten av main-grenen. Ikke last opp ZIP-filen eller mappen som sådan.
4. Velg **Commit changes**. Ikke slett LICENCE, Google-verifiseringsfiler eller andre egne filer.
5. Vent på GitHub Pages. Spilladressen er uendret. Lukk og åpne spillet på nytt ved behov. Ikke slett nettstedsdata for å oppdatere.

Spillet bruker samme lokale lagringsnøkkel som tidligere versjoner. Historiske beholdninger fra før 6.0 finnes ikke, så eksisterende aksjer settes til markedsverdien ved migrering. Nye data registreres fra oppdateringsmåneden. Sikkerhetskopier fra tidligere versjoner kan importeres i Profil.

## Drift og personvern

Ingen konto, betalingskort eller eget domene kreves for å spille. Spillet kjører på samme GitHub Pages-oppsett. Etter frivillig valg sender spillet kun en fast hendelseskategori til Supabase, som summeres per dag. Selve spilldataene lagres kun lokalt. Standardinnstillingen er av. Teknisk nettverkslogging hos nettleverandørene kan forekomme. Statistikken kan slås av i Profil. Sletting av nettleserdata kan fjerne progresjonen. Spillet har service worker for frakoblet bruk etter første vellykkede innlasting på HTTPS.

På iPhone: åpne i Safari, trykk Del → Legg til på Hjem-skjerm.

Statistikkappen for eier: https://26lufa02-dev.github.io/empire/analytics/
