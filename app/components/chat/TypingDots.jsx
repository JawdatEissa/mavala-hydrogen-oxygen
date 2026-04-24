/**
 * TypingDots - Animated loading indicator while the assistant is responding.
 */
export default function TypingDots() {
  return (
    <div className="flex items-end gap-2 justify-start">
      {/* Mini assistant avatar */}
      <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#E31837] to-[#C4152F] flex items-center justify-center shrink-0 shadow-sm shadow-[#E31837]/30">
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

      <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
        <div className="flex items-center gap-1.5">
          <span
            className="w-2 h-2 rounded-full bg-[#E31837]/60 animate-bounce"
            style={{animationDelay: '0ms', animationDuration: '900ms'}}
          />
          <span
            className="w-2 h-2 rounded-full bg-[#E31837]/80 animate-bounce"
            style={{animationDelay: '180ms', animationDuration: '900ms'}}
          />
          <span
            className="w-2 h-2 rounded-full bg-[#E31837] animate-bounce"
            style={{animationDelay: '360ms', animationDuration: '900ms'}}
          />
        </div>
      </div>
    </div>
  );
}
