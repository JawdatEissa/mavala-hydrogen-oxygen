/**
 * InputBar - Text input for sending chat messages.
 */

import {useState, useRef, useCallback} from 'react';

/**
 * @param {{onSend: (text: string) => void, disabled?: boolean}} props
 */
export default function InputBar({onSend, disabled = false}) {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);

  const handleChange = useCallback((e) => {
    setValue(e.target.value);
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, []);

  const handleSend = useCallback(() => {
    const trimmed = value.trim();
    if (trimmed && !disabled) {
      onSend(trimmed);
      setValue('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  }, [value, disabled, onSend]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend],
  );

  const canSend = Boolean(value.trim()) && !disabled;

  return (
    <div className="flex items-end gap-2">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        placeholder="Ask about nail care, skincare…"
        rows={1}
        className={[
          'flex-1 resize-none rounded-2xl border px-4 py-3 text-[13px] leading-snug',
          'font-medium placeholder:font-normal',
          'focus:outline-none focus:ring-2 focus:ring-[#E31837]/25 focus:border-[#E31837]',
          'transition-colors duration-150',
          disabled
            ? 'bg-gray-100 border-gray-200 text-gray-400 placeholder:text-gray-300 cursor-not-allowed'
            : 'bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 hover:border-gray-300 focus:bg-white',
        ].join(' ')}
        style={{minHeight: '44px', maxHeight: '120px'}}
      />

      <button
        type="button"
        onClick={handleSend}
        disabled={!canSend}
        className={[
          'flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center',
          'transition-shadow duration-150',
          canSend
            ? 'cursor-pointer bg-[#E31837] text-white shadow-md shadow-[#E31837]/30 hover:bg-[#C4152F] hover:shadow-lg hover:shadow-[#E31837]/40'
            : 'bg-gray-100 text-gray-300 cursor-not-allowed',
        ].join(' ')}
        title="Send message"
        aria-label="Send message"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-4 h-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
          />
        </svg>
      </button>
    </div>
  );
}
