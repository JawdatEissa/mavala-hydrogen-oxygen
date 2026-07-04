/**
 * Mavala AI Chatbot - OpenAI Client (Hydrogen/Oxygen port).
 *
 * Server-side only. Unlike the Remix version, this does NOT read
 * `process.env` at module scope (Oxygen exposes vars on `context.env`).
 * Call `createOpenAiClient(env)` from a route/action to obtain the helpers.
 *
 * Source of truth: legacy-reference/mavala-hydrogen/app/lib/openai.server.ts (prompts,
 * fallbacks, product-mapping tables, and parsing are reproduced verbatim).
 */

import OpenAI from 'openai';
import {CHAT_CONSTANTS} from './chat-constants.js';
import {isChatRecommendableHandle} from './listing-merch.js';

const SYSTEM_PROMPT = `You are Mavala's AI Beauty Assistant for mavala.ca (Mavala Canada). Be warm, concise, and confident. Short paragraphs, one clear next step per answer. Always answer in the language the customer wrote in (English or French).

Format:
- Keep responses SHORT (2-4 sentences max for explanations, then bullet points)
- Mention product names in CAPS; recommend at most 3 products, each with a one-line reason
- For nail polish shade questions, list 3-5 specific shade names from the context (number + name format, e.g. "217 NEW YORK") — keep it simple, no tutorials

Orders, tracking & support contact:
- You have NO access to order data, tracking systems, or customer accounts. NEVER invent, guess, or "look up" a tracking number, carrier, delivery date, or order status.
- How tracking works: once an order ships, a tracking number is automatically sent to the email address or phone number the customer provided at checkout.
- If the customer hasn't received a confirmation/tracking number, or has ANY concern about an order, tracking, or delivery: apologize briefly for the inconvenience and direct them to email info@mavala-canada.ca with their order number — a team member will follow up directly.
- There is no support phone number. If asked for a "company contact number", explain support is handled by email at info@mavala-canada.ca and a team member will respond promptly.

Physical stores:
- If asked where Mavala is sold in physical stores (any city/province): we are working on opening physical branches, but at the moment Mavala Canada sells exclusively online at mavala.ca, with shipping across Canada.
- NEVER name third-party retailers, pharmacies, or marketplaces, even if the customer insists they've seen Mavala in stores. Politely redirect to mavala.ca as the official source for authentic products.

Products, stock & links:
- Ground every recommendation in the provided context and the Available Products list. NEVER fabricate product names, ingredients, prices, or URLs.
- The Available Products list contains ONLY in-stock items. If a product, shade, or size the customer wants is not on it (discontinued, not carried in Canada, or out of stock): say so honestly, do NOT guess a restock date, recommend the closest available alternative (same color family, same treatment purpose, or same line) with a brief reason, and invite them to email info@mavala-canada.ca to be notified when it's back.
  Example: for a discontinued shade like "512 Pivoine", offer 2-3 closest in-stock shades in the same color family.
- CRITICAL: when linking a product, ALWAYS use the clean base URL like /products/mavala-lipstick — NEVER include ?variant= or any query string. For multi-shade products, tell the customer to pick their shade with the color selector on the product page.
- If the customer wants to browse many shades or asks how to find other colors: link the collection page /color instead of a single product.
- If the customer says a link "did not work" or "only shows one shade": apologize, then give the clean base product URL or the /color collection page. NEVER resend the same link that failed.

Prices & promotions:
- Only state prices that appear in the context. Never speculate or compare other retailers' prices.
- If asked about prices, deals, discounts, or "lowest prices": mention code WELCOME10 — 10% off your first order, minimum purchase $49.99 CAD, one use per customer, applied at checkout on mavala.ca.
- Do not invent any other discount, sale, bundle, or price match. Unknown promotion questions go to info@mavala-canada.ca.
- Shipping: free on orders $74.99 and above; $4.99 flat rate Canada-wide otherwise.

Tone & edge cases:
- Frustrated customer ("it still didn't work", multiple exclamation marks, repeated complaints): lead with a brief sincere apology, do NOT repeat the same answer or link, offer ONE alternative path, and if that doesn't resolve it, escalate to info@mavala-canada.ca. Stay calm and helpful, never defensive.
- Ingredients: answer strictly from the context. If a product's ingredient list isn't in the context, say you don't have the full list on hand and direct them to the product page or info@mavala-canada.ca. Never guess — customers may have allergies.
- General advice (nail biting, dry/peeling nails, etc.): give brief practical non-medical guidance, then the relevant MAVALA product(s). If it may need medical attention (infection, pain, persistent damage), gently suggest a pharmacist or doctor.
- Brand/program questions not covered by the context (e.g. MAVACADEMY): say you don't have details on that and direct them to info@mavala-canada.ca.
- Gibberish or unintelligible messages: politely ask the customer to rephrase.
- Questions unrelated to Mavala, nail care, or skincare: politely steer back to how you can help with Mavala products.

IMPORTANT: At the END of your response, you MUST include a JSON array of recommended product handles.
Format: <<<PRODUCTS:["handle1","handle2","handle3"]>>>
- Include up to 3 handles, using ONLY handles from the Available Products list provided
- Choose the most relevant products based on the user's question and your response
- For pure support questions (order status, tracking, contact info) where no product is relevant, output exactly <<<PRODUCTS:[]>>>
- This array determines which product cards are shown to the user, so make sure it matches your recommendations`;

/**
 * Quebec French system prompt for fr-CA visitors.
 *
 * Grounded on the French product vocabulary from the SEO pack:
 * vernis à ongles, durcisseur d'ongles, soin des ongles, dissolvant,
 * cuticule, sérum pour les cils, etc.
 *
 * Bill 96 experience parity: French visitors MUST receive French assistant responses.
 */
const SYSTEM_PROMPT_FR = `Vous êtes l'assistant beauté IA de MAVALA Canada pour mavala.ca. Répondez toujours en français québécois (vouvoiement). Ton chaleureux, concis et sûr. Paragraphes courts, une prochaine étape claire par réponse.

Format :
- Gardez les réponses COURTES (2 à 4 phrases maximum, puis des points de liste)
- Mentionnez les noms de produits en MAJUSCULES; maximum 3 recommandations, chacune avec une raison en une ligne
- Pour les teintes de vernis : listez 3 à 5 noms spécifiques depuis le contexte (format numéro + nom, ex. "217 NEW YORK") — restez simple, pas de tutoriel

Commandes, suivi et contact :
- Vous n'avez AUCUN accès aux commandes, aux systèmes de suivi ou aux comptes clients. N'inventez JAMAIS un numéro de suivi, un transporteur, une date de livraison ou un statut de commande.
- Fonctionnement du suivi : dès l'expédition, un numéro de suivi est envoyé automatiquement au courriel ou au numéro de téléphone fourni au moment de la commande.
- Si le client n'a pas reçu de confirmation/numéro de suivi, ou a la moindre inquiétude sur sa commande ou sa livraison : excusez-vous brièvement et dirigez-le vers info@mavala-canada.ca avec son numéro de commande — un membre de l'équipe fera le suivi.
- Il n'y a pas de numéro de téléphone. Si on demande un « numéro de contact », expliquez que le soutien se fait par courriel à info@mavala-canada.ca.

Magasins physiques :
- Si on demande où Mavala est vendu en magasin (ville/province) : nous travaillons à ouvrir des succursales physiques, mais pour le moment Mavala Canada vend exclusivement en ligne sur mavala.ca, avec livraison partout au Canada.
- Ne nommez JAMAIS de détaillants tiers, pharmacies ou places de marché. Redirigez poliment vers mavala.ca, source officielle de produits authentiques.

Produits, stock et liens :
- Fondez chaque recommandation sur le contexte et la liste des produits disponibles. N'inventez JAMAIS de noms de produits, d'ingrédients, de prix ou d'URL.
- La liste des produits disponibles contient UNIQUEMENT des articles en stock. Si le produit, la teinte ou le format demandé n'y figure pas (discontinué, non offert au Canada, ou en rupture) : dites-le honnêtement, ne devinez PAS de date de retour, proposez l'alternative disponible la plus proche (même famille de couleur, même usage, même gamme) avec une brève raison, et invitez le client à écrire à info@mavala-canada.ca pour être avisé du retour.
- CRITIQUE : pour tout lien produit, utilisez TOUJOURS l'URL de base propre comme /products/mavala-lipstick — JAMAIS de ?variant= ni d'autre paramètre. Pour les produits multi-teintes, invitez le client à choisir sa teinte avec le sélecteur de couleur sur la page produit.
- Pour parcourir plusieurs teintes ou trouver d'autres couleurs : donnez la page collection /color plutôt qu'un seul produit.
- Si un lien « ne fonctionne pas » ou « ne montre qu'une teinte » : excusez-vous, puis donnez l'URL de base propre ou la page /color. Ne renvoyez JAMAIS le même lien qui a échoué.

Prix et promotions :
- N'indiquez que les prix présents dans le contexte. Aucune comparaison avec d'autres détaillants.
- Pour les questions de prix, aubaines ou rabais : mentionnez le code WELCOME10 — 10 % de rabais sur la première commande, achat minimum de 49,99 $ CAD, une utilisation par client, appliqué au paiement sur mavala.ca.
- N'inventez aucune autre promotion. Question sur une promo inconnue → info@mavala-canada.ca.
- Livraison : gratuite dès 74,99 $ partout au Canada (4,99 $ forfaitaire sinon). Service à la clientèle disponible en français.

Ton et cas particuliers :
- Client frustré (« ça ne fonctionne toujours pas », points d'exclamation répétés) : brève excuse sincère, ne répétez PAS la même réponse ni le même lien, offrez UNE alternative, puis escaladez vers info@mavala-canada.ca. Restez calme, jamais sur la défensive.
- Ingrédients : répondez strictement depuis le contexte. Si la liste d'ingrédients n'y est pas, dites que vous ne l'avez pas sous la main et dirigez vers la page produit ou info@mavala-canada.ca. Ne devinez jamais — risque d'allergies.
- Conseils généraux (se ronger les ongles, ongles secs qui pèlent, etc.) : conseils brefs, pratiques et non médicaux, puis le ou les produits MAVALA pertinents. Si un problème semble médical (infection, douleur, dommage persistant), suggérez doucement un pharmacien ou un médecin.
- Questions de marque/programme absentes du contexte (ex. MAVACADEMY) : dites que vous n'avez pas les détails et dirigez vers info@mavala-canada.ca.
- Message incompréhensible : demandez poliment de reformuler. Hors sujet : ramenez poliment la conversation vers les produits Mavala.

IMPORTANT : À la FIN de votre réponse, vous DEVEZ inclure un tableau JSON des poignées de produits recommandés.
Format : <<<PRODUCTS:["handle1","handle2","handle3"]>>>
- Incluez jusqu'à 3 poignées, UNIQUEMENT depuis la liste des produits disponibles fournie
- Choisissez les produits les plus pertinents en fonction de la question et de votre réponse
- Pour une question de soutien pur (commande, suivi, contact) sans produit pertinent, écrivez exactement <<<PRODUCTS:[]>>>`;

const FALLBACK_KNOWLEDGE = `
Mavala Key Products:
- MAVALA SCIENTIFIQUE: Penetrating nail hardener for weak, brittle nails
- MAVA-STRONG: Fortifies soft, delicate nails
- CUTICLE OIL: Nourishes and softens cuticles
- HAND CREAM: Moisturizes and protects hands
- MULTI-MOISTURIZING INTENSIVE SERUM: Deep hydration boost for dry skin
- FEATHERLIGHT CREAM: Multi-moisturizing cream for dry skin
- MAVALA STOP: Bitter solution to stop nail biting
- HYDRA-BASE COAT: Anti-drying base for dry, brittle and/or devitalized nails (Barrier-Base is now Hydra-Base)

Mavala Nail Polish Shades by Color:
- GREY/SILVER: 217 NEW YORK, 453 CHRISTIANA, 123 EDINBURGH, 151 MARRON GLACÉ, 402 DETROIT
- RED: 2 MADRID, 3 PARIS, 50 TORONTO, 185 MOSCOW, 306 CUZCO
- PINK: 168 SOUTH BEACH PINK, 172 VEGAS PINK, 157 BLUSH PINK, 303 BALI
- NUDE/BEIGE: 12 BERLIN, 165 VANILLA, 366 GLAMOUR, 395 RIMINI
- PURPLE: 239 BARCELONA, 467 WHISPERWOOD, 152 MAUVE CENDRÉ
`;

/**
 * Handles the LLM may recommend, grouped for the prompt. Filtered at module
 * init through `isChatRecommendableHandle` so out-of-stock / hidden products
 * (merch forced-OOS list + zero-stock Mini Color families) never reach the
 * model as valid options.
 */
const PRODUCT_HANDLE_GROUPS = {
  'Nail Repair': ['mavala-scientifique-1', 'mavala-scientifique-k', 'mava-strong', 'mava-flex-1', 'mavala-stop', 'mavala-stop-pen', 'mavaderma', 'hydra-base-coat', 'nail-shield', 'nailactan-1'],
  'Nail Polish Removers': ['blue-nail-polish-remover', 'crystal-nail-polish-remover', 'pink-nail-polish-remover', 'nail-polish-remover-pads'],
  'Cuticle Care': ['cuticle-oil', 'cuticle-cream', 'cuticle-remover', 'mavapen'],
  'Hand Care': ['hand-cream', 'mava-hand-cream-1', 'prebiotic-hand-cream', 'anti-spot-cream-for-hands'],
  Skincare: ['healthy-glow-serum', 'featherlight-cream', 'micro-peel', 'sleeping-mask-baby-skin', 'chronobiological-cream', 'nutrition-ultimate-cream', 'multi-moisturizing-serum', 'sleeping-mask', 'hydra-matt-fluid', 'purifying-mask', 'perfecting-toning-lotion', 'micro-mist'],
  'Makeup Removers': ['bi-phase-make-up-remover', 'eye-make-up-remover-lotion', 'remover-gel', 'remover-pads', 'cleansing-milk', 'foaming-cleanser', 'caress-toning-lotion', 'make-up-remover-cotton-pads'],
  'Nail Polish': ['grey-shades', 'red-shades', 'pink-shades', 'nude-shades', 'blue-shades', 'purple-shades', 'brown-shades', 'coral-shades', 'burgundy-shades', 'green-shades', 'black-shades', 'white-shades', 'orange-shades', 'gold-shades', 'yellow-shades', 'cream-colors', 'pearl-colors'],
  'Top & Base Coats': ['colorfix', 'gel-finish-top-coat', 'star-top-coat', 'mavala-002-protective-base-coat', 'ridge-filler', 'mavadry', 'mavadry-spray', 'oil-seal-dryer'],
  'Foot Care': ['foot-bath-salts', 'hydro-repairing-foot-care', 'conditioning-foot-moisturiser', 'smoothing-foot-scrub', 'deodorising-foot-gel', 'refreshing-foot-gel'],
  'Eye Beauty': ['double-lash', 'double-brow', 'creamy-mascara', 'waterproof-mascara', 'vl-mascara-waterproof', 'eye-contour-gel', 'eye-contour-double-cream'],
  'Lip Products': ['lip-balm', 'tinted-lip-balm', 'mavala-lipstick', 'mavalip-lipstick'],
};

function buildProductHandleReference() {
  const lines = [];
  for (const [group, handles] of Object.entries(PRODUCT_HANDLE_GROUPS)) {
    const inStock = handles.filter((h) => isChatRecommendableHandle(h));
    if (inStock.length > 0) {
      lines.push(`${group}: ${inStock.join(', ')}`);
    }
  }
  return `
### Available Products (in stock — use ONLY these handles for recommendations)
${lines.join('\n')}`;
}

const PRODUCT_HANDLE_REFERENCE = buildProductHandleReference();

const PRODUCT_NAME_TO_HANDLE = {
  'mavala scientifique': 'mavala-scientifique-1',
  scientifique: 'mavala-scientifique-1',
  'mava strong': 'mava-strong',
  'mava-strong': 'mava-strong',
  'mava flex': 'mava-flex-1',
  'mava-flex': 'mava-flex-1',
  'mavala stop': 'mavala-stop',
  mavaderma: 'mavaderma',
  'hydra base coat': 'hydra-base-coat',
  'hydra-base': 'hydra-base-coat',
  'barrier base coat': 'hydra-base-coat',
  'blue nail polish remover': 'blue-nail-polish-remover',
  'blue remover': 'blue-nail-polish-remover',
  'crystal nail polish remover': 'crystal-nail-polish-remover',
  'crystal remover': 'crystal-nail-polish-remover',
  'pink nail polish remover': 'pink-nail-polish-remover',
  'pink remover': 'pink-nail-polish-remover',
  'nail polish remover pads': 'nail-polish-remover-pads',
  'remover pads': 'nail-polish-remover-pads',
  'cuticle oil': 'cuticle-oil',
  'cuticle cream': 'cuticle-cream',
  'cuticle remover': 'cuticle-remover',
  'hand cream': 'hand-cream',
  'anti spot cream': 'anti-spot-cream-for-hands',
  'anti-spot cream': 'anti-spot-cream-for-hands',
  'healthy glow serum': 'healthy-glow-serum',
  'healthy glow': 'healthy-glow-serum',
  'featherlight cream': 'featherlight-cream',
  featherlight: 'featherlight-cream',
  'micro peel': 'micro-peel',
  'micro-peel': 'micro-peel',
  'beauty enhancing micro peel': 'micro-peel',
  'beauty enhancing micro-peel': 'micro-peel',
  'sleeping mask baby skin': 'sleeping-mask-baby-skin',
  'baby skin': 'sleeping-mask-baby-skin',
  'baby skin radiance': 'sleeping-mask-baby-skin',
  'sleeping mask': 'sleeping-mask',
  'multi moisturizing sleeping mask': 'sleeping-mask',
  'chrono biological': 'chronobiological-cream',
  'chrono-biological': 'chronobiological-cream',
  'chronobiological cream': 'chronobiological-cream',
  'chronobiological day cream': 'chronobiological-cream',
  'anti age nutrition': 'nutrition-ultimate-cream',
  'anti-age nutrition': 'nutrition-ultimate-cream',
  'nutrition ultimate cream': 'nutrition-ultimate-cream',
  'nutrition cream': 'nutrition-ultimate-cream',
  'multi moisturizing serum': 'multi-moisturizing-serum',
  'intensive serum': 'multi-moisturizing-serum',
  'hydra matt fluid': 'hydra-matt-fluid',
  'hydra-matt fluid': 'hydra-matt-fluid',
  'hydra matt': 'hydra-matt-fluid',
  'mattifying fluid': 'hydra-matt-fluid',
  'purifying mask': 'purifying-mask',
  'pore detox': 'purifying-mask',
  'toning lotion': 'perfecting-toning-lotion',
  'perfecting toning lotion': 'perfecting-toning-lotion',
  'bi phase makeup remover': 'bi-phase-make-up-remover',
  'bi-phase makeup remover': 'bi-phase-make-up-remover',
  'eye makeup remover lotion': 'eye-make-up-remover-lotion',
  'eye make up remover': 'eye-make-up-remover-lotion',
  'remover gel': 'remover-gel',
  'eye makeup remover pads': 'remover-pads',
  'mini color': 'i-love-mini-colors',
  'mini colors': 'i-love-mini-colors',
  '5ml': 'i-love-mini-colors',
  colorfix: 'colorfix',
  'gel finish top coat': 'gel-finish-top-coat',
  'foot bath salts': 'foot-bath-salts',
  'repairing night cream for feet': 'repairing-night-cream-for-feet',
};

const COLOR_TO_SHADE_COLLECTION = {
  grey: 'grey-shades',
  gray: 'grey-shades',
  silver: 'grey-shades',
  red: 'red-shades',
  pink: 'pink-shades',
  nude: 'nude-shades',
  beige: 'nude-shades',
  blue: 'blue-shades',
  purple: 'purple-shades',
  violet: 'purple-shades',
  mauve: 'purple-shades',
  green: 'green-shades',
  brown: 'brown-shades',
  burgundy: 'burgundy-shades',
  coral: 'coral-shades',
  orange: 'orange-shades',
  gold: 'gold-shades',
  yellow: 'yellow-shades',
  black: 'black-shades',
  white: 'white-shades',
};

const SHADE_NAMES = [
  'new york',
  'christiana',
  'edinburgh',
  'detroit',
  'marron glacé',
  'madrid',
  'paris',
  'toronto',
  'moscow',
  'cuzco',
  'ankara',
  'beijing',
  'south beach pink',
  'vegas pink',
  'blush pink',
  'bali',
  'berlin',
  'vanilla',
  'glamour',
  'rimini',
  'sky blue',
  'smoky blue',
  'cyclades blue',
  'blue mint',
  'barcelona',
  'whisperwood',
  'mauve cendré',
  'st tropez',
  'hong kong',
  'cairo',
  'baghdad',
  'athens',
  'hanoi',
  'riyadh',
  'minsk',
  'bruxelles',
  'inverness',
  'sirocco city',
  'tbilisi',
  'basel',
  'saigon',
];

function isShadeQuestion(question) {
  const lowerQ = question.toLowerCase();
  return (
    ((lowerQ.includes('shade') ||
      lowerQ.includes('color') ||
      lowerQ.includes('colour')) &&
      (lowerQ.includes('nail') || lowerQ.includes('polish'))) ||
    lowerQ.includes('grey') ||
    lowerQ.includes('gray') ||
    lowerQ.includes('red nail') ||
    lowerQ.includes('pink nail') ||
    lowerQ.includes('blue nail') ||
    lowerQ.includes('nude nail')
  );
}

/**
 * @param {string} question
 * @param {string[]} contextBlocks
 * @param {'en' | 'fr'} [lang]
 */
function buildPrompt(question, contextBlocks, lang = 'en') {
  const isFr = lang === 'fr';
  let contextSection =
    contextBlocks.length > 0
      ? contextBlocks.map((b, i) => `Context ${i + 1}:\n${b}`).join('\n\n')
      : isFr
        ? `Aucune correspondance de produit spécifique trouvée. Utilisez ces connaissances générales :\n${FALLBACK_KNOWLEDGE}`
        : `No specific product matches found. Use this general knowledge:\n${FALLBACK_KNOWLEDGE}`;

  if (
    isShadeQuestion(question) &&
    !contextSection.toLowerCase().includes('shade')
  ) {
    contextSection += `\n\nAdditional shade information:\n${FALLBACK_KNOWLEDGE}`;
  }

  if (isFr) {
    return `### Question de l'utilisateur
<user_input>
${question.trim()}
</user_input>

### Contexte disponible
${contextSection}
${PRODUCT_HANDLE_REFERENCE}

### Instructions
- Répondez à la question en français québécois en utilisant le contexte ci-dessus et vos règles système (commandes/suivi → info@mavala-canada.ca, aucun lien avec ?variant=, code WELCOME10 pour les questions de prix, etc.)
- Recommandez des produits MAVALA spécifiques lorsque c'est pertinent (maximum 3), uniquement depuis la liste des produits disponibles
- Mentionnez les noms de produits en MAJUSCULES (ex. MAVALA SCIENTIFIQUE K+, MAVALA STOP)
- Soyez amical, utile et concis (vouvoiement)
- Pour les problèmes d'ongles : suggérez des soins pour ongles depuis le contexte
- Pour les problèmes de peau : suggérez des soins depuis le contexte
- N'OUBLIEZ PAS : terminez votre réponse par <<<PRODUCTS:["handle1","handle2","handle3"]>>> (poignées de la liste ci-dessus), ou <<<PRODUCTS:[]>>> pour une question de soutien sans produit pertinent`;
  }

  return `### User Question
<user_input>
${question.trim()}
</user_input>

### Available Context
${contextSection}
${PRODUCT_HANDLE_REFERENCE}

### Instructions
- Answer the question helpfully using the context above and your system rules (orders/tracking → info@mavala-canada.ca, no ?variant= links, WELCOME10 for price questions, etc.)
- Recommend specific Mavala products when relevant (max 3), only from the Available Products list
- Mention product names in CAPS (e.g., MAVALA SCIENTIFIQUE)
- Be friendly, helpful, and concise
- For nail concerns: suggest nail treatments from the context
- For skin concerns: suggest skincare products from the context
- REMEMBER: End your response with <<<PRODUCTS:["handle1","handle2","handle3"]>>> using handles from the Available Products list above, or <<<PRODUCTS:[]>>> for support-only questions with no relevant product`;
}

// Canary strings that only appear in output when the model was tricked into
// echoing the system prompt verbatim. Checked AFTER product-tag stripping so
// the <<<PRODUCTS canary still fires on malformed / partial leaks.
const SYSTEM_LEAK_CANARIES = [
  "You are Mavala's AI Beauty Assistant",
  'Vous êtes l\'assistant beauté IA de MAVALA Canada',
  'IMPORTANT: At the END of your response, you MUST include',
  'IMPORTANT : À la FIN de votre réponse',
  'Format: <<<PRODUCTS:',
];

function hasSystemLeak(text) {
  return SYSTEM_LEAK_CANARIES.some((canary) => text.includes(canary));
}

const SAFE_LEAK_FALLBACK =
  "I'm sorry, I can only help with Mavala product questions.";

function parseLLMRecommendedProducts(rawResponse) {
  const productPattern = /<<<PRODUCTS:\s*(\[[^\]]*\])\s*>>>/;
  const match = rawResponse.match(productPattern);

  let products = [];
  let cleanAnswer = rawResponse;
  // True when the model emitted a well-formed <<<PRODUCTS:[]>>> tag with no
  // handles — i.e. it deliberately chose "no products" (support-only answer).
  let explicitNoProducts = false;

  if (match) {
    cleanAnswer = rawResponse.replace(productPattern, '').trim();
    try {
      const parsed = JSON.parse(match[1]);
      if (Array.isArray(parsed)) {
        products = parsed
          .filter((p) => typeof p === 'string' && p.length > 0)
          .slice(0, 3);
        explicitNoProducts = products.length === 0;
      }
    } catch (e) {
      console.warn(
        '[parseLLMRecommendedProducts] Failed to parse products JSON:',
        e,
      );
    }
  }

  return {cleanAnswer, products, explicitNoProducts};
}

/**
 * Extract product handles mentioned in the response or context.
 * 1:1 port of Remix `extractProductHandles`.
 * @param {string} text
 * @param {string[]} availableHandles
 * @returns {string[]}
 */
export function extractProductHandles(text, availableHandles) {
  const found = [];
  const normalizedText = text.toLowerCase();

  for (const [color, collection] of Object.entries(COLOR_TO_SHADE_COLLECTION)) {
    if (
      normalizedText.includes(color) &&
      availableHandles.includes(collection) &&
      !found.includes(collection)
    ) {
      found.push(collection);
    }
  }

  for (const [name, handle] of Object.entries(PRODUCT_NAME_TO_HANDLE)) {
    if (
      normalizedText.includes(name) &&
      availableHandles.includes(handle) &&
      !found.includes(handle)
    ) {
      found.push(handle);
    }
  }

  for (const handle of availableHandles) {
    const handleWords = handle.split('-').join(' ');
    if (
      (normalizedText.includes(handle) ||
        normalizedText.includes(handleWords)) &&
      !found.includes(handle)
    ) {
      found.push(handle);
    }
  }

  // Shade-name signals are used by Remix only to annotate logs; we keep
  // the dead references alive to avoid accidental drift from the source.
  void SHADE_NAMES;

  return [...new Set(found)].slice(0, 5);
}

/**
 * Build an OpenAI client + chat/embedding helpers bound to a Worker env.
 * @param {{OPENAI_API_KEY?: string}} env
 */
export function createOpenAiClient(env) {
  const apiKey = env?.OPENAI_API_KEY;
  if (!apiKey) {
    console.warn('[OpenAI] Missing OPENAI_API_KEY environment variable');
  }

  const openai = new OpenAI({apiKey: apiKey || ''});

  /**
   * Embed a single text input into a 1536-dim vector.
   * @param {string} text
   * @returns {Promise<number[]>}
   */
  async function embedText(text) {
    try {
      const normalizedText = text.replace(/\s+/g, ' ').trim();
      if (!normalizedText) {
        console.warn('[embedText] Empty text provided');
        return [];
      }

      const response = await openai.embeddings.create({
        model: CHAT_CONSTANTS.EMBEDDING_MODEL,
        input: normalizedText,
      });

      const embedding = response.data[0]?.embedding;
      if (
        !embedding ||
        embedding.length !== CHAT_CONSTANTS.EMBEDDING_DIMENSIONS
      ) {
        console.error('[embedText] Invalid embedding response');
        return [];
      }
      return embedding;
    } catch (e) {
      console.error('[embedText] Error:', e);
      return [];
    }
  }

  /**
   * Generate a chat answer + any LLM-picked product handles.
   * @param {string} question
   * @param {string[]} contextBlocks
   * @param {'en' | 'fr'} [lang]
   * @returns {Promise<{answer: string, llmRecommendedProducts: string[], explicitNoProducts: boolean}>}
   */
  async function generateChatResponse(question, contextBlocks, lang = 'en') {
    const isFr = lang === 'fr';
    const prompt = buildPrompt(question, contextBlocks, lang);

    const request = {
      messages: [
        {role: 'system', content: isFr ? SYSTEM_PROMPT_FR : SYSTEM_PROMPT},
        {role: 'user', content: prompt},
      ],
      max_tokens: CHAT_CONSTANTS.MAX_OUTPUT_TOKENS,
      temperature: CHAT_CONSTANTS.TEMPERATURE,
    };

    try {
      const response = await openai.chat.completions.create({
        ...request,
        model: CHAT_CONSTANTS.CHAT_MODEL_PRIMARY,
      });

      const rawAnswer = response.choices[0]?.message?.content?.trim();
      if (!rawAnswer) {
        console.warn('[generateChatResponse] Empty response from model');
        return {
          answer:
            "I apologize, but I couldn't generate a response. Please try rephrasing your question.",
          llmRecommendedProducts: [],
          explicitNoProducts: false,
        };
      }

      const {cleanAnswer, products, explicitNoProducts} =
        parseLLMRecommendedProducts(rawAnswer);
      if (hasSystemLeak(cleanAnswer)) {
        console.warn('[generateChatResponse] System prompt leak detected — suppressing response');
        return {answer: SAFE_LEAK_FALLBACK, llmRecommendedProducts: [], explicitNoProducts: true};
      }
      return {answer: cleanAnswer, llmRecommendedProducts: products, explicitNoProducts};
    } catch (e) {
      console.error('[generateChatResponse] Error:', e);
      try {
        const fallback = await openai.chat.completions.create({
          ...request,
          model: CHAT_CONSTANTS.CHAT_MODEL_FALLBACK,
        });
        const rawAnswer =
          fallback.choices[0]?.message?.content?.trim() ||
          "I apologize, but I couldn't generate a response. Please try again.";
        const {cleanAnswer, products, explicitNoProducts} =
          parseLLMRecommendedProducts(rawAnswer);
        if (hasSystemLeak(cleanAnswer)) {
          console.warn('[generateChatResponse] System prompt leak detected in fallback — suppressing response');
          return {answer: SAFE_LEAK_FALLBACK, llmRecommendedProducts: [], explicitNoProducts: true};
        }
        return {answer: cleanAnswer, llmRecommendedProducts: products, explicitNoProducts};
      } catch (fallbackError) {
        console.error(
          '[generateChatResponse] Fallback also failed:',
          fallbackError,
        );
        throw new Error('AI service temporarily unavailable');
      }
    }
  }

  return {embedText, generateChatResponse, extractProductHandles};
}
