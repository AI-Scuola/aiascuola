# Immagine coordinata

Riferimento visivo di tutti i software e i servizi di AI a Scuola. Vale per chi li scrive a mano e per chi li fa scrivere a un'AI: se un progetto e questo documento non concordano, si corregge il progetto.

| File | A cosa serve |
|---|---|
| `README.md` | Le regole (questo documento). |
| [`stile.css`](stile.css) | Colori, caratteri e componenti pronti. I valori esatti stanno qui. |
| [`tavole.html`](tavole.html) | Tutto quanto visto dal vivo: aprilo con un doppio clic. |
| [`logo/`](logo/) | Logo e simbolo, a colori e in bianco. |
| [`font/`](font/) | Titillium Web, utilizzabile senza connessione, con la sua licenza. |
| [`profilo.svg`](profilo.svg) | Arco di Augusto, Sacra di San Michele e montagna. |

## L'idea

Tre segni, presi dai materiali del liceo:

1. **Il petrolio del logo** è il colore di tutto ciò che è istituzionale o che si può premere.
2. **La rete** della copertina del PTOF: fili che uniscono dischi colorati. Ogni figura della scuola è un nodo.
3. **Il profilo della valle** sotto un cielo notturno: si usa solo per presentare, mai mentre si lavora.

Le schermate di lavoro sono quindi bianche e tranquille, con un solo disco colorato a dire per chi è il software. L'illustrazione sta nelle pagine di presentazione.

### Da dove viene ogni scelta

| Fonte | Cosa prendiamo | Cosa lasciamo |
|---|---|---|
| Logo | Petrolio, forma, spazio attorno | |
| Copertina del PTOF 2025-2028 | Rete, dischi, colori accesi, cielo, profilo, caratteri geometrici | Stelle, globo e sfumature dentro le schermate di lavoro |
| [Sito del liceo](https://www.liceonorbertorosa.edu.it/) | Titillium Web, colore dei testi, angoli di 4 px, ombra delle schede | Il rosso della testata e il viola: nei nostri software il rosso vuol dire solo errore |

## Logo

- A colori su bianco o su `--velo`; in bianco su petrolio, notte o cielo. Nessun altro colore.
- Altezza minima del logo completo: 40 px a schermo, 12 mm in stampa. Sotto questa misura si usa il simbolo.
- Spazio libero attorno: almeno la larghezza di una gamba della "n".
- Non si deforma, non si ruota, non si ombreggia e non si mette sopra l'illustrazione.
- Il logo indica il liceo, non il software. I software non hanno un logo proprio: hanno un nome e il disco della loro figura.

## Colori

### Istituzionali, testi e superfici

| Nome | Valore | Uso |
|---|---|---|
| `--petrolio` | `#105d71` | Titoli, link, bottone principale, piè di pagina |
| `--petrolio-scuro` | `#0b4252` | Bottone principale al passaggio del mouse |
| `--testo` | `#17324d` | Testo |
| `--tenue` | `#455b71` | Testo secondario |
| `--fondo` | `#ffffff` | Fondo delle pagine |
| `--velo` | `#eef4f6` | Zone di servizio, righe evidenziate |
| `--filo` | `#cfdde3` | Divisori e fili |
| `--bordo-campo` | `#6f8797` | Bordo dei campi da compilare |
| `--notte`, `--cielo`, `--orizzonte` | `#0b1733`, `#14527c`, `#7cc6dc` | Cielo della testata illustrata |

### Figure della scuola

| Figura | Nome | Valore |
|---|---|---|
| Docenti | `--docenti` | `#22a7ff` |
| Docenti di sostegno | `--docenti-sostegno` | `#ff3db0` |
| Tecnici di laboratorio | `--tecnici-laboratorio` | `#55d010` |
| Collaboratori scolastici | `--collaboratori-scolastici` | `#ffa005` |
| Amministrativi | `--amministrativi` | `#ffe400` |
| Dirigenti | `--dirigenti` | `#ff6a2b` |
| Comuni | `--comuni` | `#5fd3d6` |

- Si usano **solo come riempimento del disco**, con l'icona in `--notte`. Mai per testi, bottoni o bordi: su bianco non si leggono.
- Il disco è sempre accompagnato dal nome, perché alcuni colori si somigliano e non tutti li distinguono.
- Un software per più figure porta il disco della prima; quello utile a tutti porta "Comuni".
- Colori e icone sono gli stessi di [`home/categorie.json`](../home/categorie.json): se ne cambia uno, si cambia in entrambi i posti.

### Esiti

| Esito | Testo | Fondo |
|---|---|---|
| Riuscito | `#3c6b0c` | `#f0f7e4` |
| Attenzione | `#7a4700` | `#fff3d1` |
| Errore, azione irreversibile | `#b02000` | `#fdece7` |

Il colore conferma quello che il testo dice già, non lo sostituisce.

## Caratteri

| Ruolo | Carattere | Peso |
|---|---|---|
| Titoli e nomi dei software | Century Gothic, come il logo e la copertina | 700 |
| Tutto il resto | Titillium Web, come il sito | 400 testo, 600 etichette e bottoni, 700 evidenze |
| Codici e segnaposto | Consolas | 400 |

- Century Gothic arriva con Microsoft Office e non si può distribuire con i software. Dove manca, i titoli passano a Titillium Web 700, che è incluso: la pagina deve funzionare con entrambi.
- Misure: titolo di pagina 32 px, sezione 22 px, sottosezione 18 px, testo 17 px, note 15 px. Mai sotto 14 px.
- Il tutto maiuscolo è riservato al titolo della testata illustrata.
- Orari e numeri in colonna hanno cifre della stessa larghezza (`font-variant-numeric: tabular-nums`).

## Forme

- Angoli di 4 px. Di tondo ci sono solo i dischi.
- Fili di 3 px in `--filo` sul bianco, di 4 px in bianco sul cielo. Un filo unisce sempre due cose: non è una decorazione.
- Ombra solo sotto le schede che si aprono o si scelgono. Le sezioni si separano con lo spazio, non con le cornici.
- Icone al tratto su griglia 24 × 24, spessore 1,8, estremità tonde, senza riempimento. Niente emoji.

## Schermate

### Software

Dall'alto: barra con logo, filo, disco della figura e nome; poi subito il lavoro da fare. Niente testata illustrata.

- Un solo bottone principale per schermata. Gli altri sono col bordo; le azioni irreversibili usano `grave`.
- Le procedure in più fasi usano i passi numerati uniti dal filo.
- Bottoni e campi alti almeno 44 px.

### Pagine di presentazione

Barra, testata illustrata, contenuto, piè di pagina petrolio. Il testo della testata sta nella metà scura del cielo: sull'orizzonte il bianco non si legge.

### Schermi a parete

Stessi colori e Titillium Web. Petrolio pieno per ciò che è in corso, bianco e `--velo` per ciò che viene dopo. Su 1920 × 1080 nessun testo sotto 28 px.

### Servizi ospitati da altri, come Google Sites

Logo a colori in alto, tema petrolio `#105d71`, testo `#17324d`, Titillium Web se disponibile. Come immagine di testata si usa il cielo con il profilo.

## Documenti Word e PDF

- Logo in alto a sinistra, alto 15 mm, solo in prima pagina. Se l'atto richiede l'intestazione ufficiale della scuola, vale quella.
- Titoli in Century Gothic grassetto, petrolio: 16 pt il titolo, 13 pt le sezioni.
- Testo in Calibri 11 pt, nero o `#17324d`.
- Tabelle con la riga di intestazione in petrolio su fondo bianco e soli fili orizzontali.
- Niente dischi né illustrazioni negli atti.

## Testi

- Si dà del tu a chi usa il software. I documenti prodotti restano nel registro della scuola.
- I bottoni dicono cosa succede: "Crea il verbale", non "OK" o "Invia".
- Maiuscola solo a inizio frase, senza punto finale su titoli e bottoni.
- Un errore dice che cosa non è andato e che cosa fare.
- Il nome di un software è di due parole, con le iniziali maiuscole: Regia Schermo, Verbali Riunioni.

## Accessibilità

- Contrasto minimo 4,5:1 per i testi e 3:1 per bordi dei campi e icone. Le coppie indicate qui lo rispettano: se ne usi altre, misurale.
- Il contorno da tastiera resta visibile: magenta `#d6158a` sul chiaro, bianco dentro gli elementi con classe `nr-scuro`.
- Tutto si usa da tastiera e a 360 px di larghezza.
- Solo tema chiaro.

## Usarla in un progetto

1. Copia nel progetto `stile.css`, `font/`, `logo/logo.png` e, per una pagina di presentazione, `profilo.svg`. I software funzionano offline: non si collegano questi file da Internet.
2. Collega `stile.css` prima del foglio di stile del progetto, che contiene solo ciò che è specifico.
3. Parti da questa barra, cambiando figura, icona e nome:

```html
<header class="nr-barra"><div class="nr-largo">
  <img src="logo/logo.png" alt="Liceo Norberto Rosa">
  <span class="nr-filo"></span>
  <span class="nr-disco" style="--colore:var(--dirigenti)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h3M14 14h2"/></svg></span>
  <span class="nr-nome">Regia Schermo</span>
</div></header>
```

Se il software è un unico file HTML, lo script che lo genera incorpora CSS, font e logo in base64.

Se serve un componente che qui manca, lo si disegna con questi valori; quando serve a un secondo progetto, lo si aggiunge a `stile.css` e a `tavole.html`.

### Prima di pubblicare

- [ ] Barra con logo, disco e nome giusti
- [ ] Nessun colore scritto a mano che esista già in `stile.css`
- [ ] Un solo bottone principale per schermata
- [ ] Provato da tastiera, a 360 px e senza connessione
- [ ] Errori scritti con che cosa fare
