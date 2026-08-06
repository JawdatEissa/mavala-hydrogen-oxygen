/**
 * Regression check for the French nail-concern pages.
 *
 *   node scripts/verify-nail-concern-fr.cjs
 *
 * The failure this guards against is a French URL that quietly serves English
 * copy. That is worse than having no French URL at all — for a Quebec reader,
 * for Bill 96, and for Google, which will see a page declaring `lang="fr-CA"`
 * and `hreflang="fr-CA"` while the body is in English.
 *
 * It also guards the hreflang reciprocity. The English pages spent months
 * self-referencing (`enUrl === frUrl`), which told Google there was no French
 * alternate. If that ever regresses it is invisible on the page.
 */
const {transform} = require('sucrase');
const fs = require('fs');
const path = require('path');
const Module = require('module');

const ROOT = path.resolve(__dirname, '..');
process.chdir(ROOT);

const origResolve = Module._resolveFilename;
Module._resolveFilename = function (req, ...rest) {
  if (req.startsWith('~/')) {
    const base = path.join(ROOT, 'app', req.slice(2));
    for (const ext of ['', '.js', '.jsx', '.json']) {
      if (fs.existsSync(base + ext) && fs.statSync(base + ext).isFile()) return base + ext;
    }
  }
  return origResolve.call(this, req, ...rest);
};
for (const ext of ['.js', '.jsx']) {
  require.extensions[ext] = (mod, filename) => {
    mod._compile(
      transform(fs.readFileSync(filename, 'utf8'), {
        transforms: ['jsx', 'imports'],
        filePath: filename,
      }).code,
      filename,
    );
  };
}

let fail = 0;
const check = (label, cond, detail = '') => {
  console.log(`${cond ? 'PASS  ' : 'FAIL  '}${label}${detail ? ` — ${detail}` : ''}`);
  if (!cond) fail++;
};

const {NAIL_CONCERN_FR} = require(path.join(ROOT, 'app/data/nail-concern-fr.js'));
const concerns = JSON.parse(fs.readFileSync(path.join(ROOT, 'app/data/nail-concerns.json'), 'utf8'));
const seo = require(path.join(ROOT, 'app/lib/seo.js'));

// --- Coverage --------------------------------------------------------------
const enSlugs = concerns.map((c) => c.slug);
const frSlugs = Object.keys(NAIL_CONCERN_FR);
const missing = enSlugs.filter((s) => !NAIL_CONCERN_FR[s]);
const extra = frSlugs.filter((s) => !enSlugs.includes(s));

check(`all ${enSlugs.length} concerns have French copy`, missing.length === 0, missing.join(', ') || 'none missing');
check('no orphan French entries', extra.length === 0, extra.join(', ') || 'none');

// --- Completeness and language --------------------------------------------
const REQUIRED = ['name', 'h1', 'titleTag', 'metaDescription', 'concern', 'solution'];

// Words that would only appear if English leaked through. Deliberately common
// English function words — product names and brand terms stay English on
// purpose, so this checks prose, not nouns.
const ENGLISH_TELLS = /\b(the|and|with|your|nails?|apply|before|after|every|from|that|this|which|when|while)\b/i;

for (const slug of enSlugs) {
  const fr = NAIL_CONCERN_FR[slug];
  if (!fr) continue;

  for (const field of REQUIRED) {
    check(`${slug}: ${field} present`, typeof fr[field] === 'string' && fr[field].trim().length > 0);
  }

  check(`${slug}: titleTag <= 70 chars`, fr.titleTag.length <= 70, `${fr.titleTag.length}`);
  check(`${slug}: metaDescription <= 155 chars`, fr.metaDescription.length <= 155, `${fr.metaDescription.length}`);

  // Body copy should read as French. Strip known brand/product names first.
  const body = `${fr.concern} ${fr.solution}`
    .replace(/Mavala[^\s.,;:]*/gi, '')
    .replace(/MAVA-MED|Mava-Flex|Mava-Strong|Nailactan|Colorfix|Hydra-Base Coat|Gel Finish Top Coat|Mavadry Spray|Oil Seal Dryer|Nail Shield|Mavaderma|Cuticle (Remover|Cream|Oil)|Scientifique K\+|Instant Killer|Bitrex/gi, '');
  const tell = body.match(ENGLISH_TELLS);
  check(`${slug}: body reads as French (no English leaking)`, !tell, tell ? `found "${tell[0]}"` : '');

  // French copy should actually carry French orthography somewhere.
  check(`${slug}: uses French accents`, /[àâäçéèêëîïôöùûüœ]/i.test(body));

  check(`${slug}: has French primaryTerms`, Array.isArray(fr.primaryTerms) && fr.primaryTerms.length > 0);
}

// --- Medical caution preserved --------------------------------------------
// Every English page that refers the reader to a dermatologist must do the
// same in French. Losing that in translation is the one error here with a
// real-world consequence.
for (const c of concerns) {
  const enRefers = /dermatologist/i.test(`${c.concern} ${c.solution}`);
  if (!enRefers) continue;
  const fr = NAIL_CONCERN_FR[c.slug];
  check(
    `${c.slug}: dermatologist referral kept in French`,
    fr && /dermatologue/i.test(`${fr.concern} ${fr.solution}`),
  );
}
// nail-fungus must not gain a cure claim in translation.
const fungus = NAIL_CONCERN_FR['nail-fungus'];
check(
  'nail-fungus: no cure/guarantee claim added in French',
  !/guéri(t|r|son) garanti|élimine définitivement|guérison assurée/i.test(`${fungus.concern} ${fungus.solution}`),
);
check('nail-fungus: keeps the referral to a professional', /dermatologue/i.test(fungus.solution));

// --- hreflang reciprocity --------------------------------------------------
const sample = 'bitten-nail';
const enMeta = seo.buildMeta({
  title: 'x',
  description: 'y',
  url: `https://mavala.ca/nail-concern/${sample}`,
  enUrl: `https://mavala.ca/nail-concern/${sample}`,
  frUrl: `https://mavala.ca/fr-ca/nail-concern/${sample}`,
});
const frMeta = seo.buildMeta({
  title: 'x',
  description: 'y',
  url: `https://mavala.ca/fr-ca/nail-concern/${sample}`,
  enUrl: `https://mavala.ca/nail-concern/${sample}`,
  frUrl: `https://mavala.ca/fr-ca/nail-concern/${sample}`,
  lang: 'fr',
});
const hrefs = (m, code) => m.filter((t) => t.rel === 'alternate' && t.hrefLang === code).map((t) => t.href);
check('EN page declares the real FR alternate (not itself)',
  hrefs(enMeta, 'fr-CA')[0] === `https://mavala.ca/fr-ca/nail-concern/${sample}`,
  hrefs(enMeta, 'fr-CA')[0]);
check('FR page declares the real EN alternate',
  hrefs(frMeta, 'en-CA')[0] === `https://mavala.ca/nail-concern/${sample}`,
  hrefs(frMeta, 'en-CA')[0]);
check('EN canonical is the EN URL',
  enMeta.find((t) => t.rel === 'canonical').href === `https://mavala.ca/nail-concern/${sample}`);
check('FR canonical is the FR URL',
  frMeta.find((t) => t.rel === 'canonical').href === `https://mavala.ca/fr-ca/nail-concern/${sample}`);

// The English route must no longer contain the self-referencing workaround.
const enRouteSrc = fs.readFileSync(path.join(ROOT, 'app/routes/nail-concern.$slug.jsx'), 'utf8');
check('EN route no longer self-references hreflang', !/frUrl:\s*url,/.test(enRouteSrc));
check('FR route exists', fs.existsSync(path.join(ROOT, 'app/routes/fr-ca.nail-concern.$slug.jsx')));

// Language toggle must know about the new routes, or FR users get dumped home.
for (const f of ['app/components/LanguageToggle.jsx', 'app/components/LanguageBanner.jsx']) {
  check(`${f} knows /fr-ca/nail-concern/`, fs.readFileSync(path.join(ROOT, f), 'utf8').includes('nail-concern'));
}

// --- Sitemap ---------------------------------------------------------------
(async () => {
  const sm = require(path.join(ROOT, 'app/routes/sitemap.custom[.xml].jsx'));
  const xml = await (await sm.loader({request: new Request('https://mavala.ca/sitemap/custom.xml')})).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

  check('sitemap has no duplicate <loc>', new Set(urls).size === urls.length, `${urls.length} urls`);
  check('sitemap declares xmlns:xhtml exactly once', (xml.match(/xmlns:xhtml/g) || []).length === 1);

  const missingEn = enSlugs.filter((s) => !urls.includes(`https://mavala.ca/nail-concern/${s}`));
  const missingFr = enSlugs.filter((s) => !urls.includes(`https://mavala.ca/fr-ca/nail-concern/${s}`));
  check(`all ${enSlugs.length} EN concern URLs in sitemap`, missingEn.length === 0, missingEn.join(', ') || 'none missing');
  check(`all ${enSlugs.length} FR concern URLs in sitemap`, missingFr.length === 0, missingFr.join(', ') || 'none missing');

  const enBlock = xml.split('<url>').find((b) => b.includes(`<loc>https://mavala.ca/nail-concern/${sample}</loc>`)) || '';
  check('EN concern sitemap entry carries the fr-CA alternate',
    enBlock.includes('hreflang="fr-CA"') && enBlock.includes(`/fr-ca/nail-concern/${sample}`));

  console.log(`\n${fail ? `${fail} CHECK(S) FAILED` : 'ALL CHECKS PASSED'}`);
  process.exit(fail ? 1 : 0);
})();
