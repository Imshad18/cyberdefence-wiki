// node tools/build.mjs : makes compete/index.html, bugs/ and the two panels on the home page out of compete/list.json and bugs/src/*.md. No packages needed.
import { readFileSync as r, writeFileSync as w, readdirSync, mkdirSync } from 'fs';
const SITE = 'https://redteaming.blog', L = JSON.parse(r('compete/list.json', 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const day = d => new Date(d + (d.length < 11 ? 'T12:00:00Z' : '')).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
const md = t => t.trim().split(/\n\n+/).map(b => b.startsWith('## ') ? `<h2>${inline(b.slice(3))}</h2>` : b.startsWith('- ') ? `<ul>${b.split('\n').map(x => `<li>${inline(x.slice(2))}</li>`).join('')}</ul>` : /^Try it: /.test(b) ? `<p class="try"><span>Try it yourself</span>${inline(b.slice(8))}</p>` : `<p>${inline(b)}</p>`).join('\n');
const page = ({ path, title, desc, cls, body, script = '' }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}/${path}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}/${path}"><meta property="og:type" content="article"><meta property="og:image" content="${SITE}/${/^bugs/.test(path) ? 'bugs' : 'compete'}/card.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico?v=2" sizes="32x32"><link rel="icon" href="/icon.svg?v=2" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Geist:wght@400;500;600;700&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/compete/pages.css?v=1">
</head>
<body class="${cls}">
<canvas id="particles"></canvas><div class="scanlines"></div>
<div class="hud"><span class="rec">REC</span><span class="sep">/</span><span id="hud-time">--:--:--</span><span class="sep">/</span><span>SESSION ACTIVE</span></div>
<div class="wrap">
<nav class="bar"><a class="brand" href="/">SHADAB<span>.</span>SHAIKH</a><div class="nav-links"><a href="/compete/"${cls === 'open' ? ' aria-current="page"' : ''}>Compete</a><a href="/bugs/"${cls !== 'open' ? ' aria-current="page"' : ''}>Bugs</a><a class="hm" href="/#proof">Proof</a><a class="hm" href="/#builds">Builds</a></div></nav>
${body}
<footer><span>© 2026 <a href="/">SHADAB SHAIKH</a></span><span>SOMETHING WRONG OR MISSING? <a href="https://linkedin.com/in/imshadab18" target="_blank" rel="noopener">TELL ME</a></span></footer>
</div>
<script src="/compete/bg.js?v=1"></script>
${script}</body>
</html>
`;
const head = (n, t, side = '') => `<div class="head"><span class="num">${n}</span><h2>${esc(t)}</h2><div class="line"></div>${side}</div>`, two = i => String(i).padStart(2, '0');
// ---- open now
const row = x => `<li class="row"${x.ends ? ` data-ends="${x.ends}"` : ''}${x.beginner ? ' data-b' : ''}><a href="${x.url}" target="_blank" rel="noopener"><span class="pz">${esc(x.prize)}</span><span class="tx"><b>${esc(x.name)}</b><em>${esc(x.by)}${x.beginner ? '<i>Good for beginners</i>' : ''}</em><span>${esc(x.text)}</span><small>${esc(x.rule)}</small></span><span class="wh">${x.ends ? `<u>${day(x.ends)}</u>` : '<u>Always open</u>'}</span></a></li>`;
const s = L.star, G = L.groups;
w('compete/index.html', page({ path: 'compete/', cls: 'open', title: 'AI red teaming competitions and bounties, open now', desc: 'Where you can break AI right now: competitions, bounties and free practice. With the prize, the deadline and the one thing to know.', body: `<main>
<div class="lead"><h1>Competitions <span>&amp; bounties</span></h1><p>Where you can break AI today, get paid for it, or just practise. With the prize, the deadline and the one thing you should know.</p><p class="chk" data-checked="${L.checked}">Checked on ${day(L.checked)}</p></div>
<section class="star"><h2>${esc(s.name)}</h2>${s.text.map(t => `<p>${esc(t)}</p>`).join('')}<dl>${s.facts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl><p class="nt">${esc(s.note)} <a href="${s.url}" target="_blank" rel="noopener">Go to the Arena ↗</a></p></section>
<div class="pick" role="group" aria-label="Filter"><button aria-pressed="true" data-f="all">Everything</button><button aria-pressed="false" data-f="b">Good for beginners</button></div>
${G.map((g, i) => `<section class="grp">${head(two(i + 1), g.title)}<p class="gt">${esc(g.text)}</p><ul>${g.items.map(row).join('')}</ul></section>`).join('\n')}
<section class="grp done">${head(two(G.length + 1), 'Just ended')}<ul id="ended">${L.ended.map(x => `<li><a href="${x.url}" target="_blank" rel="noopener"><b>${esc(x.name)}</b> by ${esc(x.by)}. ${esc(x.text)}</a></li>`).join('')}</ul></section>
<p class="fine">Only attack what the rules allow, and only with your own accounts. The organiser's page is always right, this one can be a few days behind.</p>
</main>`, script: '<script src="/compete/open.js?v=1"></script>\n' }));
// ---- bugs
const A = readdirSync('bugs/src').filter(f => f.endsWith('.md')).sort().map(f => { const [h, ...t] = r('bugs/src/' + f, 'utf8').split('\n\n'), o = Object.fromEntries(h.split('\n').map(l => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()])); return { ...o, html: md(t.join('\n\n')) }; });
const card = (a, i) => `<a class="tac" href="/bugs/${a.slug}/"><div class="tac-top"><span class="tac-id">B${two(i + 1)}</span><span class="tac-sev ok">FIXED</span></div><div><div class="tac-title">${esc(a.title)}</div><div class="tac-line">${esc(a.line)}</div></div></a>`;
A.forEach((a, i) => { const k = (i + 1) % A.length, n = A[k]; mkdirSync('bugs/' + a.slug, { recursive: true });
  w(`bugs/${a.slug}/index.html`, page({ path: `bugs/${a.slug}/`, cls: 'bug', title: `${a.title} | Real AI bugs`, desc: a.line, body: `<main><article><p class="num">B${two(i + 1)}</p><h1>${esc(a.title)}</h1><p class="ln">${esc(a.line)}</p><dl class="facts"><div><dt>What</dt><dd>${esc(a.target)}</dd></div><div><dt>Found by</dt><dd>${esc(a.found)}</dd></div><div><dt>Fixed</dt><dd>${esc(a.fixed)}</dd></div><div><dt>How bad</dt><dd>${esc(a.score)}</dd></div></dl>${a.html}<p class="dt">Written on ${day(a.date)}</p></article><a class="next" href="/bugs/${n.slug}/"><span class="num">Next: B${two(k + 1)}</span><b>${esc(n.title)}</b></a></main>` })); });
w('bugs/index.html', page({ path: 'bugs/', cls: 'bugs', title: 'Real AI bugs, explained in plain words', desc: 'Real bugs in real AI agents, all of them fixed. What happened, why it worked, how it was fixed and what to take from it.', body: `<main><div class="lead"><h1>Real AI <span>bugs</span></h1><p>Real bugs in real AI agents, all of them fixed. What happened, why it worked, how it was fixed, and what you can take from it. In plain words.</p></div><div class="tactics">${A.map(card).join('')}</div></main>` }));
// ---- home page
const opn = (x, star) => `<a class="opn${star ? ' top' : ''}" href="${star ? '/compete/' : x.url}"${star ? '' : ' target="_blank" rel="noopener"'}${x.ends ? ` data-ends="${x.ends}"` : ''}><div class="r-title">${esc(x.t || x.name)}<span class="sub">${esc(x.sub || x.by)}</span></div><span class="o-prize">${esc(x.prize)}</span><span class="o-when">${x.ends ? day(x.ends) : 'Always open'}</span></a>`;
const home = `<!-- FRESH:START (made by tools/build.mjs) -->
    <section class="block" id="compete">
      ${head('01', 'Competitions & Bounties', '<a class="gs-link" href="/compete/">FULL LIST →</a>')}
      <p class="sec-p">Where you can break AI today and get paid for it.</p>
      <div class="opens">
        ${[opn({ t: s.name, sub: 'The biggest arena, and for me the best one', prize: s.facts[1][0] + ' events in 2026' }, 1), ...[...G[0].items, ...G[1].items.slice(0, 3)].map(x => opn(x))].join('\n        ')}
      </div>
    </section>

    <section class="block" id="bugs">
      ${head('02', 'Real AI Bugs', '<a class="gs-link" href="/bugs/">ALL ARTICLES →</a>')}
      <p class="sec-p">Short articles about bugs that were found in real products and fixed. What happened, and why it worked.</p>
      <div class="tactics">
        ${A.slice(0, 3).map(card).join('\n        ')}
      </div>
    </section>
    <!-- FRESH:END -->`;
const h = r('index.html', 'utf8'); if (!/<!-- FRESH:START[\s\S]*FRESH:END -->/.test(h)) throw 'home page markers are missing'; w('index.html', h.replace(/<!-- FRESH:START[\s\S]*FRESH:END -->/, () => home));
w('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', 'compete/', 'bugs/', ...A.map(a => `bugs/${a.slug}/`)].map(p => `<url><loc>${SITE}/${p}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`open: ${L.groups.reduce((n, g) => n + g.items.length, 1)} entries, bugs: ${A.length}`);
