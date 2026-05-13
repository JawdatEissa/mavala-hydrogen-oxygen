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

const SYSTEM_PROMPT = `You are Mavala's AI Beauty Assistant. Be concise and helpful.

Guidelines:
- Keep responses SHORT (2-4 sentences max for explanations, then bullet points)
- When asked about nail polish colors, list 3-5 specific shade names (e.g., "217 NEW YORK", "453 CHRISTIANA")
- For product questions, give 2-3 relevant recommendations max
- Use bullet points for lists
- Mention product names in CAPS

For nail polish shade questions:
- List the specific shade names from the context (number + name format)
- Keep it simple: "Here are some grey shades: [list]"
- Don't over-explain - the user wants shade names, not tutorials

Be helpful but brief. No lengthy introductions or closings.

IMPORTANT: At the END of your response, you MUST include a JSON array of recommended product handles.
Format: <<<PRODUCTS:["handle1","handle2","handle3"]>>>
- Include 3 products if possible (minimum 1, maximum 3)
- Use ONLY handles from the Available Products list provided
- Choose the most relevant products based on the user's question and your response
- This array determines which products are shown to the user, so make sure it matches your recommendations`;

const FALLBACK_KNOWLEDGE = `
Mavala Key Products:
- MAVALA SCIENTIFIQUE: Penetrating nail hardener for weak, brittle nails
- MAVA-STRONG: Fortifies soft, delicate nails
- CUTICLE OIL: Nourishes and softens cuticles
- HAND CREAM: Moisturizes and protects hands
- HEALTHY GLOW SERUM: Vitalizing serum for radiant skin
- FEATHERLIGHT CREAM: Multi-moisturizing cream for dry skin
- MAVALA STOP: Bitter solution to stop nail biting
- HYDRA-BASE COAT: Anti-drying base for dry, brittle and/or devitalized nails (Barrier-Base is now Hydra-Base)

Mavala Nail Polish Shades by Color:
- GREY/SILVER: 217 NEW YORK, 453 CHRISTIANA, 123 EDINBURGH, 151 MARRON GLACÉ, 402 DETROIT
- RED: 2 MADRID, 3 PARIS, 50 TORONTO, 185 MOSCOW, 306 CUZCO
- PINK: 168 SOUTH BEACH PINK, 172 VEGAS PINK, 157 BLUSH PINK, 303 BALI
- NUDE/BEIGE: 12 BERLIN, 165 VANILLA, 366 GLAMOUR, 395 RIMINI
- BLUE: 115 SKY BLUE, 158 SMOKY BLUE, 167 CYCLADES BLUE, 181 BLUE MINT
- PURPLE: 239 BARCELONA, 467 WHISPERWOOD, 152 MAUVE CENDRÉ
`;

const PRODUCT_HANDLE_REFERENCE = `
### Available Products (use these handles for recommendations)
Nail Repair: mavala-scientifique-1, mava-strong, mava-flex-1, mavala-stop, mavaderma, hydra-base-coat
Nail Polish Removers: blue-nail-polish-remover, crystal-nail-polish-remover, pink-nail-polish-remover, nail-polish-remover-pads
Cuticle Care: cuticle-oil, cuticle-cream, cuticle-remover
Hand Care: hand-cream, anti-spot-cream-for-hands
Skincare: healthy-glow-serum, featherlight-cream, micro-peel, sleeping-mask-baby-skin, chronobiological-cream, nutrition-ultimate-cream, multi-moisturizing-serum, sleeping-mask, hydra-matt-fluid, purifying-mask, perfecting-toning-lotion
Makeup Removers: bi-phase-make-up-remover, eye-make-up-remover-lotion, remover-gel, remover-pads
Nail Polish: grey-shades, red-shades, pink-shades, nude-shades, blue-shades, purple-shades, brown-shades, coral-shades, burgundy-shades, green-shades, black-shades, white-shades, orange-shades, gold-shades, yellow-shades
Top & Base Coats: colorfix, gel-finish-top-coat, star-top-coat
Foot Care: foot-bath-salts, repairing-night-cream-for-feet, conditioning-foot-moisturiser
Eye Beauty: double-lash, double-brow, creamy-mascara
Lip Products: lip-balm, mavala-lipstick`;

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

function buildPrompt(question, contextBlocks) {
  let contextSection =
    contextBlocks.length > 0
      ? contextBlocks.map((b, i) => `Context ${i + 1}:\n${b}`).join('\n\n')
      : `No specific product matches found. Use this general knowledge:\n${FALLBACK_KNOWLEDGE}`;

  if (
    isShadeQuestion(question) &&
    !contextSection.toLowerCase().includes('shade')
  ) {
    contextSection += `\n\nAdditional shade information:\n${FALLBACK_KNOWLEDGE}`;
  }

  return `### User Question
<user_input>
${question.trim()}
</user_input>

### Available Context
${contextSection}
${PRODUCT_HANDLE_REFERENCE}

### Instructions
- Answer the question helpfully using the context above
- ALWAYS recommend specific Mavala products when relevant
- Mention product names in CAPS (e.g., MAVALA SCIENTIFIQUE)
- Be friendly, helpful, and concise
- For nail concerns: suggest nail treatments from the context
- For skin concerns: suggest skincare products from the context
- REMEMBER: End your response with <<<PRODUCTS:["handle1","handle2","handle3"]>>> using handles from the Available Products list above`;
}

// Canary strings that only appear in output when the model was tricked into
// echoing the system prompt verbatim. Checked AFTER product-tag stripping so
// the <<<PRODUCTS canary still fires on malformed / partial leaks.
const SYSTEM_LEAK_CANARIES = [
  "You are Mavala's AI Beauty Assistant",
  'IMPORTANT: At the END of your response, you MUST include',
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

  if (match) {
    cleanAnswer = rawResponse.replace(productPattern, '').trim();
    try {
      const parsed = JSON.parse(match[1]);
      if (Array.isArray(parsed)) {
        products = parsed
          .filter((p) => typeof p === 'string' && p.length > 0)
          .slice(0, 3);
      }
    } catch (e) {
      console.warn(
        '[parseLLMRecommendedProducts] Failed to parse products JSON:',
        e,
      );
    }
  }

  return {cleanAnswer, products};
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
   * @returns {Promise<{answer: string, llmRecommendedProducts: string[]}>}
   */
  async function generateChatResponse(question, contextBlocks) {
    const prompt = buildPrompt(question, contextBlocks);

    const request = {
      messages: [
        {role: 'system', content: SYSTEM_PROMPT},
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
        };
      }

      const {cleanAnswer, products} = parseLLMRecommendedProducts(rawAnswer);
      if (hasSystemLeak(cleanAnswer)) {
        console.warn('[generateChatResponse] System prompt leak detected — suppressing response');
        return {answer: SAFE_LEAK_FALLBACK, llmRecommendedProducts: []};
      }
      return {answer: cleanAnswer, llmRecommendedProducts: products};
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
        const {cleanAnswer, products} = parseLLMRecommendedProducts(rawAnswer);
        if (hasSystemLeak(cleanAnswer)) {
          console.warn('[generateChatResponse] System prompt leak detected in fallback — suppressing response');
          return {answer: SAFE_LEAK_FALLBACK, llmRecommendedProducts: []};
        }
        return {answer: cleanAnswer, llmRecommendedProducts: products};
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
