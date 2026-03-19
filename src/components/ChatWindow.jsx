import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import EmptyState from './EmptyState';
import LoadingIndicator from './LoadingIndicator';

const ChatWindow = ({ messages, status, onPromptSelect }) => {
  const bottomRef = useRef(null);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, status]);

  if (messages.length === 0 && status === 'idle') {
    return (
      <div className="flex-grow-1 overflow-auto">
        <EmptyState onPromptSelect={onPromptSelect} />
      </div>
    );
  }

  return (
    <div className="message-list container-fluid h-100">
      {messages.map((msg, index) => (
        <MessageBubble key={index} role={msg.role} content={msg.content} />
      ))}
      
      {status === 'loading' && <LoadingIndicator />}
      
      {status === 'error' && (
        <div className="message-wrapper message-assistant">
          <div style={{ maxWidth: '80%' }}>
            <div className="bot-label">
              <span>🇮🇳</span> BHAGAT SINGH
            </div>
            <div className="message-bubble error-message">
              <p>Kranti jaldi nahi aati. Kuch problem hui hai — kripya dobara try karein (Something went wrong).</p>
            </div>
          </div>
        </div>
      )}
      
      <div ref={bottomRef} />
    </div>
  );
};

export default ChatWindow;
