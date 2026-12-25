const {transform}=require('sucrase');const fs=require('fs');const path=require('path');const Module=require('module');
const ROOT=process.cwd();
const React=require('react');
const {renderToStaticMarkup}=require('react-dom/server');
// Stub react-router: we are checking the SSR HTML of one component, not routing.
const RR={
  Link:({to,children,...p})=>React.createElement('a',{href:String(to),...p},children),
  useLocation:()=>({pathname:'/'}),
  useLoaderData:()=>({}),
};
const orig=Module._resolveFilename;
Module._resolveFilename=function(req,...rest){
  if(req==='react-router') return '__RR__';
  if(req.startsWith('~/')){const b=path.join(ROOT,'app',req.slice(2));
    for(const e of ['','.js','.jsx','.json']) if(fs.existsSync(b+e)&&fs.statSync(b+e).isFile()) return b+e;}
  return orig.call(this,req,...rest);
};
const origLoad=Module._load;
const STUBS={
  'react-router':RR,
  '~/components/BestsellerCard':{BestsellerCard:()=>null},
  '~/components/MavalaCares':{MavalaCares:()=>null},
  '~/lib/pdp-copy':{formatPdpTitle:(t)=>t},
  '~/lib/product-meta':{getListingMeta:()=>''},
  '~/lib/scraped-products.server':{findScrapedProductFlexible:async()=>null},
};
Module._load=function(req,...rest){ if(STUBS[req]) return STUBS[req]; return origLoad.call(this,req,...rest); };
for(const ext of ['.js','.jsx']){
  require.extensions[ext]=(m,f)=>m._compile(transform(fs.readFileSync(f,'utf8'),{transforms:['jsx','imports'],jsxRuntime:'automatic',filePath:f}).code,f);
}
const {NailGrowthPlan}=require(path.join(ROOT,'app/components/NailGrowthPlan.jsx'));
const d=require(path.join(ROOT,'app/data/nail-growth-plan.js'));
let fail=0;const ck=(l,c,x='')=>{console.log(`${c?'PASS  ':'FAIL  '}${l}${x?` — ${x}`:''}`);if(!c)fail++;};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#x27;');
for(const lang of ['en','fr']){
  const html=renderToStaticMarkup(React.createElement(NailGrowthPlan,{lang,products:[]}));
  const n=re=>(html.match(re)||[]).length;
  ck(`[${lang}] exactly one <h1>`,n(/<h1[ >]/g)===1,String(n(/<h1[ >]/g)));
  ck(`[${lang}] <h2> count is 7`,n(/<h2[ >]/g)===7,String(n(/<h2[ >]/g)));
  ck(`[${lang}] <h3> count is 17 (8 steps + 4 blocks + 5 losses)`,n(/<h3[ >]/g)===17,String(n(/<h3[ >]/g)));
  const faqs=d.NAIL_GROWTH_FAQS.map(q=>lang==='fr'?q.answer_fr:q.answer);
  const missing=faqs.filter(a=>!html.includes(esc(a).slice(0,60)));
  ck(`[${lang}] all FAQ answers in SSR HTML (accordion is CSS-hidden)`,missing.length===0,`${faqs.length-missing.length}/${faqs.length}`);
  ck(`[${lang}] every HowTo step name is visible`,d.NAIL_GROWTH_STEPS[lang].every(s=>html.includes(esc(s.name).slice(0,35))));
  ck(`[${lang}] direct answer block is rendered`,html.includes(esc(d.NAIL_GROWTH_ANSWER[lang]).slice(0,60)));
  ck(`[${lang}] cover image referenced`,html.includes(d.NAIL_GROWTH_META.image));
  ck(`[${lang}] routine figure referenced`,html.includes(d.NAIL_GROWTH_IMAGES.routine.src));
  ck(`[${lang}] optional recovery figure resolves cleanly (no stray undefined)`,!/undefined/.test(html));
  const t=html.replace(/<[^>]+>/g,' ').replace(/&#x27;/g,"'").replace(/&#x2019;/g,'\u2019').replace(/\s+/g,' ');
  ck(`[${lang}] no efficacy percentage in the rendered page`,!/\d{1,3}\s?%/.test(t),(t.match(/\d{1,3}\s?%/)||[''])[0]||'none');
  ck(`[${lang}] the cited growth rate is on the page`,/3[.,]47/.test(t)&&/1[.,]62/.test(t));
  ck(`[${lang}] before/after figure rendered`,html.includes('nailactan-post-gel-nail-recovery.jpg'));
  ck(`[${lang}] before/after caption qualifies the 2-week claim in text`,
     /condition, not length|l'état, pas la longueur/i.test(t));
  // "cells harden into keratin" is the biology and is fine. What must never
  // appear is keratin presented as something Nailactan contains — it is not in
  // the INCI list, and the supplied ingredients graphic gets this wrong.
  const keratinSentences=(t.match(/[^.!?]*\b(keratin|kératine)\b[^.!?]*[.!?]/gi)||[]);
  const badKeratin=keratinSentences.filter(x=>/contains|contient|ingredient|ingrédient|enriched|enrichi|nailactan/i.test(x));
  ck(`[${lang}] keratin never presented as a Nailactan ingredient`,badKeratin.length===0,badKeratin.map(x=>x.slice(0,70)).join(' || ')||`${keratinSentences.length} biological mention(s)`);
  ck(`[${lang}] routes the reader to a doctor or pharmacist`,/pharmacist|doctor|pharmacien|médecin/i.test(t));
  const p=lang==='fr'?'/fr-ca':'';
  for(const h of d.NAIL_GROWTH_PRODUCT_HANDLES) ck(`[${lang}] links ${p}/products/${h}`,html.includes(`href="${p}/products/${h}"`));
  ck(`[${lang}] links the sibling 12-week guide`,html.includes(`${p}/blog/strengthen-weak-nails-plan`));
  ck(`[${lang}] links /nail-diagnosis`,html.includes(`href="${p}/nail-diagnosis"`));
  ck(`[${lang}] no straight-quote mojibake`,!/Ã©|Ã¨|â€™/.test(html));
  console.log(`      [${lang}] rendered words: ${html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().split(' ').length}`);
}

// --- Route meta(): the four JSON-LD blocks and the head tags ---------------
for (const [lang, file] of [
  ['en', 'app/routes/blog.nail-growth-plan.jsx'],
  ['fr', 'app/routes/fr-ca.blog.nail-growth-plan.jsx'],
]) {
  const route = require(path.join(ROOT, file));
  const tags = route.meta({data: {seoOrigin: 'https://mavala.ca'}});
  const ld = tags.filter((t) => t['script:ld+json']).map((t) => t['script:ld+json']);
  const types = ld.map((n) => n && n['@type']);
  ck(`[${lang}] meta() emits 4 JSON-LD blocks`, ld.length === 4, types.join(', '));
  for (const want of ['BlogPosting', 'BreadcrumbList', 'HowTo', 'FAQPage'])
    ck(`[${lang}] emits ${want}`, types.includes(want));
  const jsonld = ld.find((n) => n['@type'] === 'HowTo');
  ck(`[${lang}] HowTo steps match the rendered list`,
    jsonld.step.length === d.NAIL_GROWTH_STEPS[lang].length,
    `${jsonld.step.length}/${d.NAIL_GROWTH_STEPS[lang].length}`);
  const crumbs = ld.find((n) => n['@type'] === 'BreadcrumbList');
  const last = crumbs.itemListElement[crumbs.itemListElement.length - 1];
  const wantUrl = `https://mavala.ca${lang === 'fr' ? d.NAIL_GROWTH_META.frPath : d.NAIL_GROWTH_META.path}`;
  ck(`[${lang}] breadcrumb tail matches the URL`,
    JSON.stringify(last).includes(wantUrl), JSON.stringify(last.item || last).slice(0, 90));
  const art = ld.find((n) => n['@type'] === 'BlogPosting');
  ck(`[${lang}] BlogPosting image is absolute`, /^https:\/\//.test(String(art.image)), String(art.image));
  ck(`[${lang}] BlogPosting inLanguage`, art.inLanguage === (lang === 'fr' ? 'fr-CA' : 'en-CA'), art.inLanguage);
  ck(`[${lang}] og:image absolute`,
    tags.some((t) => t.property === 'og:image' && /^https:\/\//.test(t.content)));
  ck(`[${lang}] every JSON-LD block serialises`, ld.every((n) => JSON.stringify(n).length > 50));
}

console.log(`\n${fail?`${fail} SSR CHECK(S) FAILED`:'ALL SSR CHECKS PASSED'}`);
process.exit(fail?1:0);
