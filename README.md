# AI a Scuola

Una collezione di software local first, che funzionano principalmente offline, per facilitare le attività lavorative all'interno delle scuole pubbliche italiane. Il progetto nasce da un percorso di formazione organizzato al Liceo Classico e Scienze Umane N.Rosa (Susa) e Liceo Scientifico e Artistico Statale Norberto Rosa (Bussoleno).

## Organizzazione

Ogni software ha il proprio repository. Questo è l'indice: ogni cartella corrisponde a una figura che lavora nella scuola ed elenca i software che le servono, con i link per scaricarli. Un software utile a più figure compare in più elenchi.

| Cartella | Contenuto |
|---|---|
| [docenti](docenti/) | Software per la didattica, le verifiche e la valutazione. |
| [docenti-sostegno](docenti-sostegno/) | Software per il supporto al PEI, i materiali semplificati e le osservazioni. |
| [tecnici-laboratorio](tecnici-laboratorio/) | Software per gli assistenti tecnici: inventario, manutenzioni e prenotazione dei laboratori. |
| [collaboratori-scolastici](collaboratori-scolastici/) | Software per il personale ausiliario: turni, visitatori e segnalazioni. |
| [amministrativi](amministrativi/) | Software per gli assistenti amministrativi e il DSGA: scadenze, modelli di documenti e controllo dei dati. |
| [dirigenti](dirigenti/) | Software per il dirigente scolastico e i suoi collaboratori: sostituzioni, impegni e circolari. |
| [comuni](comuni/) | Software utili a più figure della scuola. |

## Software disponibili

| Software | A cosa serve | Per chi | |
|---|---|---|---|
| [Regia Schermo](https://github.com/AI-Scuola/regia-schermo) | Alterna Rai News 24 e un calendario Google su uno schermo esterno. | [Dirigenti](dirigenti/) | [Scarica](https://github.com/AI-Scuola/regia-schermo/archive/refs/heads/main.zip) |
| [Verbali Riunioni](https://github.com/AI-Scuola/verbali-riunioni) | Porta dalla registrazione di una riunione al verbale in Word, con i nomi protetti. | [Dirigenti](dirigenti/) | [Scarica](https://github.com/AI-Scuola/verbali-riunioni/archive/refs/heads/main.zip) |
| [Anonimizzatore Dati Studenti](https://github.com/AI-Scuola/anonimizzatore-studenti) | Sostituisce nomi e date degli studenti con codici in file Excel e Word, per usare un'AI, e poi li ripristina. | [Amministrativi](amministrativi/) | [Scarica](https://github.com/AI-Scuola/anonimizzatore-studenti/archive/refs/heads/main.zip) |
| [Anonimizzatore Domande Docenti](https://github.com/AI-Scuola/anonimizzatore-domande) | Sostituisce i dati personali nelle domande dei docenti, per preparare con un'AI le richieste di verifica dei titoli, e poi li ripristina. | [Amministrativi](amministrativi/) | [Scarica](https://github.com/AI-Scuola/anonimizzatore-domande/archive/refs/heads/main.zip) |

Dopo il download estrai lo ZIP e segui il README del software.

## Aggiungere un software

1. Crea un repository con il nome del software, senza la figura: per esempio `regia-schermo`.
2. Assegna le etichette (topic) `aiascuola` e quelle delle figure a cui serve, per esempio `docenti`.
3. Copia da qui `.gitignore`, `.githooks` e `Attiva sincronizzazione.bat`.
4. Aggiungi il software alla tabella qui sopra e alla pagina di ogni figura.

Tutti i repository della raccolta: [etichetta aiascuola](https://github.com/search?q=user%3AAI-Scuola+topic%3Aaiascuola&type=repositories).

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
