/**
 * MessageBubble - Individual message display.
 * Import path changed: `@remix-run/react` -> `react-router`.
 */

import {Link} from 'react-router';
import ProductCard from './ProductCard.jsx';

/** Sparkle icon used as assistant avatar */
function AssistantAvatar() {
  return (
    <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#E31837] to-[#C4152F] flex items-center justify-center shrink-0 self-end mb-0.5 shadow-sm shadow-[#E31837]/30">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="white"
        className="w-3.5 h-3.5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"
        />
      </svg>
    </div>
  );
}

/**
 * @param {{message: {id: string, role: 'user' | 'assistant', content: string, meta?: {error?: boolean, cached?: boolean, products?: Array<{handle: string, title: string, image?: string, price?: string, category?: string}>}}}} props
 */
export default function MessageBubble({message}) {
  const isUser = message.role === 'user';
  const isError = message.meta?.error;
  const products = message.meta?.products || [];

  return (
    <div className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {/* Assistant avatar — left side */}
      {!isUser && <AssistantAvatar />}

      <div
        className={[
          'max-w-[82%] px-4 py-2.5 text-sm leading-relaxed',
          isUser
            ? 'bg-[#E31837] text-white rounded-2xl rounded-br-sm shadow-sm shadow-[#E31837]/20'
            : isError
              ? 'bg-red-50 text-red-700 border border-red-200 rounded-2xl rounded-bl-sm'
              : 'bg-white text-gray-800 border border-gray-100 rounded-2xl rounded-bl-sm shadow-sm',
        ].join(' ')}
      >
        <div className="whitespace-pre-wrap">{formatMessage(message.content, isUser)}</div>

        {message.meta?.cached && (
          <div className="mt-1.5">
            <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-medium bg-emerald-100 text-emerald-700 rounded-md">
              cached
            </span>
          </div>
        )}

        {!isUser && products.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-wide mb-2">
              Recommended products
            </p>
            <div className="space-y-2">
              {products.map((product) => (
                <ProductCard key={product.handle} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Render message content, converting markdown links to anchor/Link elements.
 * @param {string} content
 * @param {boolean} isUser
 */
function formatMessage(content, isUser) {
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = linkRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      parts.push(content.slice(lastIndex, match.index));
    }

    const [, text, url] = match;
    const isExternal = url.startsWith('http');
    const linkClass = isUser
      ? 'text-white underline underline-offset-2 hover:no-underline opacity-90'
      : 'text-[#E31837] underline underline-offset-2 hover:no-underline';

    if (isExternal) {
      parts.push(
        <a
          key={match.index}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {text}
        </a>,
      );
    } else {
      parts.push(
        <Link key={match.index} to={url} className={linkClass}>
          {text}
        </Link>,
      );
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < content.length) {
    parts.push(content.slice(lastIndex));
  }

  return parts.length > 0 ? parts : content;
}
