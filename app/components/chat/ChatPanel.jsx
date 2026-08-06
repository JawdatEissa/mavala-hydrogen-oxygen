/**
 * ChatPanel - Main chat interface.
 *
 * Hydrogen-specific tweaks: `@remix-run/react` -> `react-router`, and
 * `uuid` is replaced by `crypto.randomUUID()`.
 */

import {useState, useRef, useEffect, useCallback} from 'react';
import {Link} from 'react-router';
import {motion} from 'framer-motion';
import MessageList from './MessageList.jsx';
import InputBar from './InputBar.jsx';
import TypingDots from './TypingDots.jsx';
import {useT} from '~/lib/useLocale';

function newId() {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
  } catch {
    // ignore
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

const SUGGESTIONS = [
  'How to strengthen weak nails?',
  'Best products for dry skin?',
  'Nail polish application tips',
  'How to stop nail biting?',
  'Products for oily skin?',
];

/**
 * @param {{isLoggedIn?: boolean, onClose: () => void}} props
 */
export default function ChatPanel({isLoggedIn = false, onClose}) {
  const t = useT();
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [limitReached, setLimitReached] = useState(false);
  /** null = unknown/logged-in, number = remaining free turns for anon users */
  const [remainingTurns, setRemainingTurns] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (isLoggedIn) {
      setLimitReached(false);
      setRemainingTurns(null);
    }
  }, [isLoggedIn]);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('mavala-chat-session');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setMessages(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem('mavala-chat-session', JSON.stringify(messages));
    } catch {
      // storage full / disabled
    }
  }, [messages]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({behavior: 'smooth', block: 'end'});
  }, [messages, isLoading]);

  const sendMessage = useCallback(
    async (text) => {
      const trimmed = text.trim();
      if (!trimmed || limitReached) return;

      setError(null);

      const userMessage = {
        id: newId(),
        role: 'user',
        content: trimmed,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);

      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30_000);

        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({question: trimmed}),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          if (data.code === 'CHAT_LIMIT_REACHED') {
            setLimitReached(true);
            setError(data.error || 'Sign in to continue chatting.');
            return;
          }
          throw new Error(data.error || `Error: ${response.status}`);
        }

        if (data.error) throw new Error(data.error);

        if (typeof data.remainingTurns === 'number') {
          setRemainingTurns(data.remainingTurns);
        }

        const assistantMessage = {
          id: newId(),
          role: 'assistant',
          content: data.answer,
          timestamp: Date.now(),
          meta: {cached: data.cached, products: data.suggestedProducts},
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Something went wrong. Please try again.';
        setError(message);
        setMessages((prev) => [
          ...prev,
          {
            id: newId(),
            role: 'assistant',
            content: 'Sorry, I encountered an issue. Please try again.',
            timestamp: Date.now(),
            meta: {error: true},
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [limitReached],
  );

  const clearChat = useCallback(() => {
    setMessages([]);
    try {
      sessionStorage.removeItem('mavala-chat-session');
    } catch {
      // ignore
    }
  }, []);

  const inputDisabled = isLoading || limitReached;
  const isEmpty = messages.length === 0 && !isLoading;
  /** One anonymous turn left: show compact warning in scroll area and bottom nudge */
  const isLastFreePrompt = !isLoggedIn && !limitReached && remainingTurns === 1;

  return (
    <motion.div
      initial={{opacity: 0, y: 50}}
      animate={{opacity: 1, y: 0}}
      exit={{opacity: 0, y: 50}}
      transition={{type: 'spring', stiffness: 380, damping: 34}}
      className={[
        /* Mobile: full-width bottom sheet, respects header height */
        'fixed left-0 right-0 bottom-0 z-50',
        'h-[calc(100dvh-64px)] max-h-[calc(100dvh-64px)]',
        'rounded-t-3xl',
        /* Desktop: floating panel */
        'sm:left-auto sm:right-6 sm:bottom-6',
        'sm:h-[530px] sm:max-h-[530px] sm:w-[400px]',
        'sm:rounded-2xl',
        /* Shared */
        'bg-white shadow-2xl flex flex-col overflow-hidden',
        'border border-gray-100',
      ].join(' ')}
    >
      {/* ── Mobile drag handle ── */}
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-10 h-1 bg-gray-300 rounded-full sm:hidden shrink-0 z-10" />

      {/* ── Header ── */}
      <div className="flex items-center justify-between px-4 py-3 w-full bg-[#E31837] text-white rounded-t-2xl shrink-0">
        <div className="w-9 h-9 rounded-full flex items-center justify-center bg-white/20 flex-shrink-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"
            />
          </svg>
        </div>

        <div className="flex flex-col flex-grow ml-3 justify-center min-w-0">
          <p className="text-[15px] font-bold text-white leading-tight">{t('Mavala Beauty Assistant', 'Assistante beauté Mavala')}</p>
          <p className="text-[12px] font-normal text-white/70 leading-tight mt-0.5">
            {t('Ask me about nail care & beauty', 'Posez-moi vos questions beauté et soins')}
          </p>
        </div>

        <div className="flex flex-shrink-0 items-center gap-0.5">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearChat}
              className="cursor-pointer rounded-xl p-2 transition-colors hover:bg-white/15"
              title="Clear conversation"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                />
              </svg>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl p-2 transition-colors hover:bg-white/15"
            title="Close chat"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="h-4 w-4"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── Limit-reached banner ── */}
      {limitReached && (
        <div className="px-4 py-3 bg-amber-50 border-b border-amber-200 shrink-0">
          <p className="text-xs font-semibold text-amber-900 mb-2.5">
            You&apos;ve reached your free message limit.
          </p>
          <div className="flex gap-2">
            <Link
              to="/login"
              className="flex-1 text-center text-xs font-bold py-2.5 px-3 bg-[#E31837] text-white rounded-xl hover:bg-[#C4152F] transition-colors shadow-sm"
            >
              Sign in
            </Link>
            <Link
              to="/join"
              className="flex-1 text-center text-xs font-bold py-2.5 px-3 border-2 border-[#E31837] text-[#E31837] rounded-xl hover:bg-[#FEE8EC] transition-colors"
            >
              Create account
            </Link>
          </div>
        </div>
      )}


      {/* ── Messages / Empty state ── */}
      <div
        className="flex-1 min-h-0 overflow-y-auto bg-[#F8F9FB]"
        style={{scrollbarWidth: 'thin', scrollbarColor: '#E2E4E8 transparent'}}
      >
        {isLastFreePrompt && (
          <div className="w-full text-center text-xs text-gray-500 py-2 border-b border-gray-100 mb-2">
            {`You have ${remainingTurns} free question${
              remainingTurns === 1 ? '' : 's'
            } remaining — sign in for unlimited chat.`}
          </div>
        )}
        {isEmpty ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-start text-center px-4 pt-3 pb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E31837] to-[#C4152F] flex items-center justify-center mb-5 shadow-lg shadow-[#E31837]/30">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="white"
                className="w-8 h-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"
                />
              </svg>
            </div>

            <h4 className="text-lg font-bold text-gray-900 mb-1.5">Hello! How can I help?</h4>
            <p className="text-sm text-gray-500 mb-7 max-w-[240px] leading-relaxed">
              Ask me about nail care, skincare, or Mavala products.
            </p>

            <div className="flex flex-wrap justify-center gap-2 w-full">
              {SUGGESTIONS.map((text) => (
                <button
                  type="button"
                  key={text}
                  onClick={() => sendMessage(text)}
                  disabled={inputDisabled}
                  className="w-fit cursor-pointer px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs text-gray-600 bg-white hover:bg-gray-50 hover:ring-2 hover:ring-[#E31837]/20 transition-all shadow-sm whitespace-nowrap disabled:opacity-40 disabled:pointer-events-none disabled:cursor-not-allowed"
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Message list */
          <div className="p-4 space-y-3">
            <MessageList messages={messages} />
            {isLoading && <TypingDots />}
            <div ref={scrollRef} />
          </div>
        )}
      </div>

      {/* ── Last-turn nudge (shown only when 1 free question remains) ── */}
      {isLastFreePrompt && (
        <div className="flex items-center gap-2.5 px-4 py-2.5 bg-amber-50 border-t border-amber-200 shrink-0">
          <span className="text-base leading-none shrink-0">✨</span>
          <p className="text-[11px] text-amber-900 leading-snug">
            <span className="font-bold">{t('1 free question left.', '1 question gratuite restante.')}</span>{' '}
            <Link
              to="/login"
              className="text-[#E31837] font-bold underline underline-offset-2 hover:no-underline"
            >
              {t('Sign in', 'Connectez-vous')}
            </Link>{' '}
            {t('for unlimited chat with your Beauty Assistant.', 'pour un chat illimité avec votre assistante beauté.')}
          </p>
        </div>
      )}

      {/* ── Error bar ── */}
      {error && (
        <div className="flex items-start gap-2 px-4 py-2.5 bg-red-50 border-t border-red-100 shrink-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-4 h-4 text-red-500 shrink-0 mt-0.5"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-7 4a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm-1-9a1 1 0 0 0-1 1v4a1 1 0 1 0 2 0V6a1 1 0 0 0-1-1Z"
              clipRule="evenodd"
            />
          </svg>
          <p className="text-xs text-red-600 leading-relaxed">{error}</p>
        </div>
      )}

      {/* ── Input bar ── */}
      <div className="border-t border-gray-100 bg-white px-3 py-3 shrink-0">
        <InputBar onSend={sendMessage} disabled={inputDisabled} />
      </div>
    </motion.div>
  );
}
