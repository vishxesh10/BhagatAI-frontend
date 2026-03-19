import React, { useState, useEffect, useRef } from 'react';

const InputBar = ({ onSend, disabled }) => {
  const [input, setInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const textareaRef = useRef(null);

  useEffect(() => {
    // Focus automatically on page load
    textareaRef.current?.focus();
  }, []);

  const handleInput = (e) => {
    setInput(e.target.value);
    
    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = '48px'; // Reset
      const scrollHeight = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = scrollHeight > 120 ? '120px' : `${Math.max(48, scrollHeight)}px`;
    }
    
    if (!showHint && e.target.value.length > 0) {
      setShowHint(true);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput('');
      if (textareaRef.current) {
        textareaRef.current.style.height = '48px';
      }
    }
  };

  return (
    <div className="input-area w-100">
      <div className="input-container container-fluid p-0 d-flex position-relative">
        <textarea
          ref={textareaRef}
          className="chat-input flex-grow-1"
          placeholder="Speak to the Revolutionary..."
          value={input}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          rows={1}
        />
        <button 
          className="send-button my-auto me-2"
          onClick={handleSubmit}
          disabled={!input.trim() || disabled}
          aria-label="Send message"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </div>
      
      <div className={`input-hint ${showHint ? 'd-block' : 'd-none'}`}>
        Press Enter to send · Shift+Enter for new line
      </div>
    </div>
  );
};

export default InputBar;
