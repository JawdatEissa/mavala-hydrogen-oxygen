/**
 * ChatWidget - Floating chatbot launcher.
 *
 * Rendered from `app/root.jsx` so the launcher is visible on every route.
 * On mobile the panel opens as a full-height bottom sheet with a backdrop.
 */

import {useState, useCallback} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import ChatPanel from './ChatPanel.jsx';

/**
 * @param {{isLoggedIn?: boolean}} props
 */
export default function ChatWidget({isLoggedIn = false}) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = useCallback(() => setIsOpen((prev) => !prev), []);
  const closeChat = useCallback(() => setIsOpen(false), []);

  return (
    <>
      {/* ── Mobile backdrop ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            className="fixed inset-0 z-40 bg-black/40 sm:hidden"
            onClick={closeChat}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* ── FAB launcher ── */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            initial={{scale: 0, opacity: 0}}
            animate={{scale: 1, opacity: 1}}
            exit={{scale: 0, opacity: 0}}
            transition={{type: 'spring', stiffness: 320, damping: 26}}
            onClick={toggleChat}
            /* Slightly smaller margin on mobile so it's not cramped */
            className="chat-fab fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 h-14 rounded-full cursor-pointer bg-[#E31837] text-white shadow-lg shadow-[#E31837]/40 hover:bg-[#C4152F] hover:shadow-xl hover:shadow-[#E31837]/50 hover:ring-2 hover:ring-white/30 transition-all duration-200 flex items-center gap-2.5 px-4 group"
            aria-label="Open Mavala Beauty Assistant"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5 shrink-0 group-hover:scale-110 transition-transform duration-200"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"
              />
            </svg>
            <span className="text-sm font-semibold tracking-wide pr-0.5">Beauty Assistant</span>

          </motion.button>
        )}
      </AnimatePresence>

      {/* ── Chat panel ── */}
      <AnimatePresence>
        {isOpen && <ChatPanel isLoggedIn={isLoggedIn} onClose={closeChat} />}
      </AnimatePresence>
    </>
  );
}
