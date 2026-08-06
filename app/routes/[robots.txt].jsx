import {PROD_ORIGIN} from '~/lib/seo';

/**
 * @param {Route.LoaderArgs}
 */
export function loader({request}) {
  const url = new URL(request.url);
  const host = url.hostname.toLowerCase();
  const origin =
    host === 'mavala.ca' || host === 'www.mavala.ca'
      ? PROD_ORIGIN
      : url.origin;

  const body = robotsTxtData({url: origin});

  return new Response(body, {
    status: 200,
    headers: {
      // UTF-8 header so em dashes / comments render correctly (avoid mojibake like â€").
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': `max-age=${60 * 60 * 24}`,
    },
  });
}

/**
 * @param {{url: string}}
 */
function robotsTxtData({url}) {
  const sitemapUrl = `${url}/sitemap.xml`;

  return `# MAVALA Canada - mavala.ca
# Operated by Vanir Merchants Incorporated

User-agent: *
${generalDisallowRules()}
Sitemap: ${sitemapUrl}

# Google adsbot ignores robots.txt unless specifically named
User-agent: adsbot-google
Disallow: /cart
Disallow: /account
Disallow: /search
Allow: /search/
Disallow: /search/?*

User-agent: Nutch
Disallow: /

User-agent: AhrefsBot
Crawl-delay: 10
${generalDisallowRules()}

User-agent: AhrefsSiteAudit
Crawl-delay: 10
${generalDisallowRules()}

User-agent: MJ12bot
Crawl-Delay: 10

User-agent: Pinterest
Crawl-delay: 1

# --- AI / LLM crawlers - explicitly allowed ---
# Being citable in AI search (ChatGPT, Perplexity, Google AI Overviews,
# Claude, Gemini) is a business goal. Allow all major AI crawlers.

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: CCBot
Allow: /

User-agent: Bytespider
Allow: /

User-agent: Amazonbot
Allow: /

User-agent: Applebot-Extended
Allow: /

# llms.txt: ${url}/llms.txt
`.trim();
}

/**
 * Shopify-style general disallow rules.
 */
function generalDisallowRules() {
  return `Disallow: /cart
Disallow: /account
Disallow: /collections/*sort_by*
Disallow: /*/collections/*sort_by*
Disallow: /collections/*+*
Disallow: /collections/*%2B*
Disallow: /collections/*%2b*
Disallow: /*/collections/*+*
Disallow: /*/collections/*%2B*
Disallow: /*/collections/*%2b*
Disallow: /*/collections/*filter*&*filter*
Disallow: /blogs/*+*
Disallow: /blogs/*%2B*
Disallow: /blogs/*%2b*
Disallow: /*/blogs/*+*
Disallow: /*/blogs/*%2B*
Disallow: /*/blogs/*%2b*
Disallow: /search
Allow: /search/
Disallow: /search/?*`;
}

/** @typedef {import('./+types/[robots.txt]').Route} Route */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
