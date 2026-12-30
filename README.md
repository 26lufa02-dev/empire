# EMPIRE – Gold Edition 6.1

Et fiktivt økonomispill. Alle beløp, selskaper og finansmarkeder er spillets egne simuleringer; ingen ekte penger, reklame, kjøp i appen eller betalingsfunksjoner.

## Nytt i 6.1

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

## Oppdater fra 6.0

1. Åpne det gamle spillet og eksporter gjerne en sikkerhetskopi via **Profil → Eksporter**. Behold den på enheten.
2. Pakk ut ZIP-filen i Filer på iPhone eller på PC-en.
3. Åpne mappen **Publiser** og last opp filene inni den til samme GitHub-repository, i roten av main-grenen. Ikke last opp ZIP-filen eller mappen som sådan.
4. Velg **Commit changes**. Ikke slett LICENCE, Google-verifiseringsfiler eller andre egne filer.
5. Vent på GitHub Pages. Spilladressen er uendret. Lukk og åpne spillet på nytt ved behov. Ikke slett nettstedsdata for å oppdatere.

Spillet bruker samme lokale lagringsnøkkel som tidligere versjoner. Historiske beholdninger fra før 6.0 finnes ikke, så eksisterende aksjer settes til markedsverdien ved migrering. Nye data registreres fra oppdateringsmåneden. Sikkerhetskopier fra tidligere versjoner kan importeres i Profil.

## Drift og personvern

Ingen konto, betalingskort eller eget domene kreves for å spille. Spillet kjører på samme GitHub Pages-oppsett. Etter frivillig valg sender spillet kun en fast hendelseskategori til Supabase, som summeres per dag. Selve spilldataene lagres kun lokalt. Standardinnstillingen er av. Teknisk nettverkslogging hos nettleverandørene kan forekomme. Statistikken kan slås av i Profil. Sletting av nettleserdata kan fjerne progresjonen. Spillet har service worker for frakoblet bruk etter første vellykkede innlasting på HTTPS.

På iPhone: åpne i Safari, trykk Del → Legg til på Hjem-skjerm.

Statistikkpanelet for eier: https://supabase.com/dashboard/project/dhxkxfyglzsnytzzdmqf/explorer/notebook/289b91ed-78b2-47ef-b2f2-6a964948ca0d
