/**
 * MessageList - Renders the list of chat messages.
 * Ported from legacy-reference/mavala-hydrogen/app/components/chat/MessageList.tsx.
 */

import MessageBubble from './MessageBubble.jsx';

/**
 * @param {{messages: Array<{id: string, role: 'user' | 'assistant', content: string, meta?: any}>}} props
 */
export default function MessageList({messages}) {
  if (messages.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
    </div>
  );
}
