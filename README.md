# AI a Scuola

Una collezione di software local first, che funzionano principalmente offline, per facilitare le attività lavorative all'interno delle scuole pubbliche italiane. Il progetto nasce da un percorso di formazione organizzato al Liceo Classico e Scienze Umane N.Rosa (Susa) e Liceo Scientifico e Artistico Statale Norberto Rosa (Bussoleno).

## Organizzazione

I software sono suddivisi in cartelle: ogni cartella fa riferimento a una figura che lavora nella scuola e contiene una sottocartella per ciascun software.

| Cartella | Contenuto |
|---|---|
| [docenti](docenti/) | Software per la didattica, le verifiche e la valutazione. |
| [docenti-sostegno](docenti-sostegno/) | Software per il supporto al PEI, i materiali semplificati e le osservazioni. |
| [tecnici-laboratorio](tecnici-laboratorio/) | Software per gli assistenti tecnici: inventario, manutenzioni e prenotazione dei laboratori. |
| [collaboratori-scolastici](collaboratori-scolastici/) | Software per il personale ausiliario: turni, visitatori e segnalazioni. |
| [amministrativi](amministrativi/) | Software per gli assistenti amministrativi e il DSGA: scadenze, modelli di documenti e controllo dei dati. |
| [dirigenti](dirigenti/) | Software per il dirigente scolastico e i suoi collaboratori: sostituzioni, impegni e circolari. |
| [comuni](comuni/) | Software utili a più figure della scuola. |

## Principi

- **Local first**: i dati restano sul computer di chi usa il software.
- **Offline**: le funzioni principali non richiedono una connessione a Internet.
- **Nessun dato reale nel repository**: solo dati di esempio inventati, mai dati di studenti, famiglie o personale.

## Sincronizzazione con GitHub

Su ogni computer, dopo aver clonato il repository, fai doppio clic una volta su `Attiva sincronizzazione.bat`. Da quel momento ogni commit scarica le novità da GitHub (pull) e carica le tue (push), su qualsiasi branch.

- Se manca la connessione o c'è un conflitto, il commit resta sul computer e compare un avviso.
- Il repository è pubblico: i commit con cartelle `dati` o `dati-locali`, file `.env`, registrazioni audio, database o backup dell'archivio dei nomi non vengono caricati. È un controllo sui nomi dei file, non sul contenuto.
- Per fare un commit senza sincronizzare, da Git Bash: `SENZA_SYNC=1 git commit`.

## Credits e Licenze
