// Rigenera la home page e gli elenchi dei README dai repository pubblici dell'account.
// Uso: node home/aggiorna.mjs
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ACCOUNT = process.env.GITHUB_REPOSITORY_OWNER || 'AI-Scuola';
const INDICE = 'aiascuola'; // questo repository: non compare nell'elenco
const percorso = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const leggi = async (p) => (await readFile(percorso(p), 'utf8')).replace(/\r\n/g, '\n');

async function scaricaRepository() {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'home-page' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const tutti = [];
  for (let pagina = 1; ; pagina++) {
    const r = await fetch(`https://api.github.com/users/${ACCOUNT}/repos?per_page=100&sort=full_name&page=${pagina}`, { headers });
    if (!r.ok) throw new Error(`GitHub ha risposto ${r.status}: la home page non è stata modificata.`);
    const blocco = await r.json();
    tutti.push(...blocco);
    if (blocco.length < 100) return tutti;
  }
}

// "regia-schermo" -> "Regia Schermo"
const titolo = (nome) => nome.split(/[-_]+/).filter(Boolean).map((p) => p[0].toUpperCase() + p.slice(1)).join(' ');

// Prima frase della descrizione, accorciata se troppo lunga.
function sintesi(descrizione) {
  const testo = (descrizione || '').replace(/\s+/g, ' ').trim();
  if (!testo) return 'Descrizione in arrivo.';
  const frase = testo.split(/(?<=[.!?])\s+(?=\p{Lu})/u)[0];
  return frase.length <= 180 ? frase : `${frase.slice(0, 180).replace(/\s+\S*$/, '')}…`;
}

const html = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const md = (s) => s.replace(/[\\|[\]<>*_`]/g, '\\$&');

function inserisci(testo, nome, contenuto) {
  const inizio = `<!-- ${nome}:inizio -->`;
  const fine = `<!-- ${nome}:fine -->`;
  const a = testo.indexOf(inizio);
  const b = testo.indexOf(fine);
  if (a < 0 || b < a) throw new Error(`Mancano i segnaposto ${inizio} e ${fine}.`);
  return `${testo.slice(0, a + inizio.length)}\n${contenuto}\n${testo.slice(b)}`;
}

async function scrivi(p, testo) {
  if ((await leggi(p).catch(() => null)) === testo) return;
  await mkdir(dirname(percorso(p)), { recursive: true });
  await writeFile(percorso(p), testo);
  console.log(`Aggiornato ${p}`);
}

const categorie = JSON.parse(await leggi('home/categorie.json'));
const software = (await scaricaRepository())
  .filter((r) => !r.fork && !r.archived && !r.private && r.name !== INDICE && !r.name.startsWith('.'))
  .map((r) => ({
    nome: titolo(r.name),
    sintesi: sintesi(r.description),
    url: r.html_url,
    zip: `${r.html_url}/archive/refs/heads/${r.default_branch}.zip`,
    categorie: categorie.filter((c) => r.topics.includes(c.etichetta)),
  }))
  .sort((a, b) => a.nome.localeCompare(b.nome, 'it'));

// Home page
const gruppi = categorie
  .map((c) => ({ ...c, voci: software.filter((s) => s.categorie.includes(c)) }))
  .concat({
    etichetta: 'altri',
    nome: 'Altri software',
    descrizione: 'Software non ancora assegnati a una figura.',
    voci: software.filter((s) => !s.categorie.length),
  })
  .filter((g) => g.voci.length);

const perChi = (s) => s.categorie.map((c) => c.nome).join(', ') || 'Da definire';

const sezioni = gruppi.map((g) => `<section aria-labelledby="${g.etichetta}">
  <div class="figura">
    <h2 id="${g.etichetta}">${html(g.nome)}</h2>
    <p>${html(g.descrizione)}</p>
  </div>
  <ul>
${g.voci.map((s) => `    <li><a class="bottone" href="${html(s.url)}">
      <strong>${html(s.nome)}</strong>
      <span class="sintesi">${html(s.sintesi)}</span>
      <span class="per">Per: ${html(perChi(s))}</span>
    </a></li>`).join('\n')}
  </ul>
</section>`).join('\n');
await scrivi('home/index.html', inserisci(await leggi('home/modello.html'), 'software', sezioni));

// README principale
const tabellaCategorie = ['| Cartella | Contenuto |', '|---|---|',
  ...categorie.map((c) => `| [${c.etichetta}](${c.etichetta}/) | ${md(c.descrizione)} |`)].join('\n');
const tabellaSoftware = ['| Software | A cosa serve | Per chi | |', '|---|---|---|---|',
  ...software.map((s) => `| [${md(s.nome)}](${s.url}) | ${md(s.sintesi)} | ${
    s.categorie.map((c) => `[${c.nome}](${c.etichetta}/)`).join(', ') || 'Da definire'} | [Scarica](${s.zip}) |`)].join('\n');
let readme = await leggi('README.md');
readme = inserisci(readme, 'categorie', `\n${tabellaCategorie}\n`);
readme = inserisci(readme, 'software', `\n${tabellaSoftware}\n`);
await scrivi('README.md', readme);

// Un README per ogni categoria
for (const c of categorie) {
  const voci = software.filter((s) => s.categorie.includes(c));
  const elenco = voci.length
    ? ['| Software | A cosa serve | |', '|---|---|---|',
      ...voci.map((s) => `| [${md(s.nome)}](${s.url}) | ${md(s.sintesi)} | [Scarica](${s.zip}) |`)].join('\n')
    : 'Non ci sono ancora software in questo elenco.';
  await scrivi(`${c.etichetta}/README.md`, `# ${c.nome}\n\n${c.descrizione}\n\n${elenco}\n`);
}

console.log(`${software.length} software in ${gruppi.length} categorie.`);
for (const s of software.filter((s) => !s.categorie.length)) console.log(`Senza etichetta di categoria: ${s.nome}`);
