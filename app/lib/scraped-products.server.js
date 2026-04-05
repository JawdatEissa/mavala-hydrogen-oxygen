/** @type {Promise<Map<string, object>> | null} */
let indexPromise = null;

/**
 * Build slug → product map from fetched JSON (one fetch per worker isolate, cached).
 * JSON lives in public/data so it is deployed as a static asset, not inlined in the worker bundle.
 *
 * @param {Request} request
 */
async function getIndex(request) {
  if (!indexPromise) {
    indexPromise = (async () => {
      const url = new URL('/data/all_products_new.json', request.url).toString();
      // #region agent log
      fetch('http://127.0.0.1:7333/ingest/f87184fd-faa6-4282-8de6-059f385eb54a',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'3357d4'},body:JSON.stringify({sessionId:'3357d4',runId:'post-fix',hypothesisId:'H-asset-fetch',location:'scraped-products.server.js:getIndex',message:'fetch scraped json start',data:{path:'/data/all_products_new.json'},timestamp:Date.now()})}).catch(()=>{});
      // #endregion
      const res = await fetch(url);
      if (!res.ok) {
        // #region agent log
        fetch('http://127.0.0.1:7333/ingest/f87184fd-faa6-4282-8de6-059f385eb54a',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'3357d4'},body:JSON.stringify({sessionId:'3357d4',runId:'post-fix',hypothesisId:'H-asset-fetch',location:'scraped-products.server.js:getIndex',message:'fetch scraped json failed',data:{status:res.status},timestamp:Date.now()})}).catch(()=>{});
        // #endregion
        throw new Error(`Scraped products JSON: ${res.status}`);
      }
      const allProducts = await res.json();
      // #region agent log
      fetch('http://127.0.0.1:7333/ingest/f87184fd-faa6-4282-8de6-059f385eb54a',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'3357d4'},body:JSON.stringify({sessionId:'3357d4',runId:'post-fix',hypothesisId:'H-asset-fetch',location:'scraped-products.server.js:getIndex',message:'fetch scraped json ok',data:{count:Array.isArray(allProducts)?allProducts.length:0},timestamp:Date.now()})}).catch(()=>{});
      // #endregion
      const map = new Map();
      for (const p of allProducts) {
        const slug = typeof p.slug === 'string' ? p.slug.toLowerCase() : '';
        if (slug) map.set(slug, p);
      }
      return map;
    })();
  }
  return indexPromise;
}

/**
 * @param {string | undefined} handle
 * @param {Request} request
 * @returns {Promise<object | null>}
 */
export async function getScrapedProductByHandle(handle, request) {
  if (!handle) return null;
  const idx = await getIndex(request);
  return idx.get(handle.toLowerCase()) ?? null;
}
