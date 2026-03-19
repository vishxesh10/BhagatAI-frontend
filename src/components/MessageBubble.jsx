import React from 'react';

const MessageBubble = ({ role, content }) => {
  const isUser = role === 'user';
  
  return (
    <div className={`message-wrapper ${isUser ? 'message-user' : 'message-assistant'}`}>
      <div style={{ maxWidth: '80%' }}>
        {!isUser && (
          <div className="bot-label">
            <span>🇮🇳</span> BHAGAT SINGH
          </div>
        )}
        <div className="message-bubble">
          {content.split('\n\n').map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
