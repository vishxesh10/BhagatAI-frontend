import React from 'react';
import MessageBubble from './MessageBubble';

const LoadingIndicator = () => {
  return (
    <div className="message-wrapper message-assistant">
      <div style={{ maxWidth: '80%' }}>
        <div className="bot-label">
          <span>🇮🇳</span> BHAGAT SINGH
        </div>
        <div className="message-bubble typing-dots">
          Bhagat Singh is writing<span>.</span><span>.</span><span>.</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingIndicator;
