# AI a Scuola

**Autori:** Enrico Bassi e Liceo Norberto Rosa

Una collezione di software local first, che funzionano principalmente offline, per facilitare le attività lavorative all'interno delle scuole pubbliche italiane. Il progetto nasce da un percorso di formazione organizzato al Liceo Classico e Scienze Umane N.Rosa (Susa) e Liceo Scientifico e Artistico Statale Norberto Rosa (Bussoleno).

**[Apri la home page](https://ai-scuola.github.io/aiascuola/)**: un bottone per ogni software, divisi per figura.

## Organizzazione

Ogni software ha il proprio repository. Questo è l'indice: ogni cartella corrisponde a una figura che lavora nella scuola ed elenca i software che le servono, con i link per scaricarli. Un software utile a più figure compare in più elenchi.

<!-- categorie:inizio -->

| Cartella | Contenuto |
|---|---|
| [docenti](docenti/) | Software per la didattica, le verifiche e la valutazione. |
| [docenti-sostegno](docenti-sostegno/) | Software per il supporto al PEI, i materiali semplificati e le osservazioni. |
| [tecnici-laboratorio](tecnici-laboratorio/) | Software per gli assistenti tecnici: inventario, manutenzioni e prenotazione dei laboratori. |
| [collaboratori-scolastici](collaboratori-scolastici/) | Software per il personale ausiliario: turni, visitatori e segnalazioni. |
| [amministrativi](amministrativi/) | Software per gli assistenti amministrativi e il DSGA: scadenze, modelli di documenti e controllo dei dati. |
| [dirigenti](dirigenti/) | Software per il dirigente scolastico e i suoi collaboratori: sostituzioni, impegni e circolari. |
| [comuni](comuni/) | Software utili a più figure della scuola. |

<!-- categorie:fine -->

## Software disponibili

<!-- software:inizio -->

| Software | A cosa serve | Per chi | |
|---|---|---|---|
| [Anonimizzatore Domande](https://github.com/AI-Scuola/anonimizzatore-domande) | Sostituisce i dati personali nelle domande dei docenti, per preparare con un'AI le richieste di verifica dei titoli, e poi li ripristina. | [Amministrativi](amministrativi/) | [Scarica](https://github.com/AI-Scuola/anonimizzatore-domande/archive/refs/heads/main.zip) |
| [Anonimizzatore Pdf](https://github.com/AI-Scuola/anonimizzatore-pdf) | Trova i nomi di persona in un PDF, anche scansionato, e li oscura in modo permanente. | [Dirigenti](dirigenti/) | [Scarica](https://github.com/AI-Scuola/anonimizzatore-pdf/archive/refs/heads/main.zip) |
| [Anonimizzatore Studenti](https://github.com/AI-Scuola/anonimizzatore-studenti) | Sostituisce nomi e date degli studenti con codici, per usare un'AI senza condividere i dati, e poi li ripristina. | [Amministrativi](amministrativi/) | [Scarica](https://github.com/AI-Scuola/anonimizzatore-studenti/archive/refs/heads/main.zip) |
| [Orario Supplenze](https://github.com/AI-Scuola/orario-supplenze) | Propone le sostituzioni dei docenti assenti a partire dall'orario e prepara le comunicazioni per i docenti. | [Dirigenti](dirigenti/) | [Scarica](https://github.com/AI-Scuola/orario-supplenze/archive/refs/heads/main.zip) |
| [Regia Schermo](https://github.com/AI-Scuola/regia-schermo) | Alterna Rai News 24 e un calendario Google su uno schermo esterno. | [Dirigenti](dirigenti/) | [Scarica](https://github.com/AI-Scuola/regia-schermo/archive/refs/heads/main.zip) |
| [Verbali Riunioni](https://github.com/AI-Scuola/verbali-riunioni) | Registra una riunione scolastica, la trascrive sul computer riconoscendo chi parla e la esporta in Word. | [Dirigenti](dirigenti/) | [Scarica](https://github.com/AI-Scuola/verbali-riunioni/archive/refs/heads/main.zip) |

<!-- software:fine -->

Dopo il download estrai lo ZIP e segui il README del software.

## Aggiungere un software

1. Crea un repository con il nome del software, senza la figura: per esempio `regia-schermo`.
2. Scrivi la descrizione del repository su GitHub: la prima frase diventa la sintesi sul bottone.
3. Assegna le etichette (topic) `aiascuola` e quelle delle figure a cui serve, per esempio `docenti`. Senza l'etichetta di una figura il software finisce in "Altri software".
4. Copia da qui `.gitignore`, `.githooks` e `Attiva sincronizzazione.bat`.

La home page e gli elenchi si aggiornano da soli ogni ora con tutti i repository pubblici dell'account, esclusi fork e archiviati. Per non aspettare: [Aggiorna home page](https://github.com/AI-Scuola/aiascuola/actions/workflows/home.yml), poi **Run workflow**.

Le tabelle di questa pagina, i README delle cartelle e `home/index.html` sono generati: le modifiche fatte a mano vengono sovrascritte. L'aspetto della home page si cambia in `home/modello.html`, le categorie in `home/categorie.json`.

Tutti i repository della raccolta: [etichetta aiascuola](https://github.com/search?q=user%3AAI-Scuola+topic%3Aaiascuola&type=repositories).

## Immagine coordinata

Logo, colori, caratteri e componenti comuni a tutti i software sono in [immagine-coordinata](immagine-coordinata/). Ogni nuovo software parte da lì.

## Principi

- **Local first**: i dati restano sul computer di chi usa il software.
- **Offline**: le funzioni principali non richiedono una connessione a Internet.
- **Nessun dato reale nel repository**: solo dati di esempio inventati, mai dati di studenti, famiglie o personale.

## Sincronizzazione con GitHub

Vale per questo repository e per quelli dei software. Su ogni computer, dopo aver clonato un repository, fai doppio clic una volta su `Attiva sincronizzazione.bat`. Da quel momento ogni commit scarica le novità da GitHub (pull) e carica le tue (push), su qualsiasi branch.

- Se manca la connessione o c'è un conflitto, il commit resta sul computer e compare un avviso.
- Il repository è pubblico: i commit con cartelle `dati` o `dati-locali`, file `.env`, registrazioni audio, database o backup dell'archivio dei nomi non vengono caricati. È un controllo sui nomi dei file, non sul contenuto.
- Per fare un commit senza sincronizzare, da Git Bash: `SENZA_SYNC=1 git commit`.

## Credits e Licenze

Copyright © 2026 Enrico Bassi e Liceo Norberto Rosa.

Questo repository (indice, home page, immagine coordinata e script di sincronizzazione) è distribuito con licenza [EUPL-1.2](LICENSE) (European Union Public Licence). Il testo ufficiale in italiano è su [Joinup](https://joinup.ec.europa.eu/collection/eupl/eupl-text-eupl-12).

Ogni software ha la propria licenza, indicata nel suo repository: EUPL-1.2 per tutti, tranne [Anonimizzatore PDF](https://github.com/AI-Scuola/anonimizzatore-pdf), che è AGPL-3.0 perché usa PyMuPDF.

La licenza non riguarda il logo del Liceo Norberto Rosa, né il carattere Titillium Web (SIL Open Font License, testo in `immagine-coordinata/font/LICENZA-OFL.txt`).
