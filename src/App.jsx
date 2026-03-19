import React, { useState } from 'react';
import ChatWindow from './components/ChatWindow';
import InputBar from './components/InputBar';

function App() {
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | loading | streaming | error

  const handleSend = async (text) => {
    const newMessages = [...messages, { role: 'user', content: text }];
    setMessages(newMessages);
    setStatus('loading');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      setStatus('streaming');
      
      // Add empty assistant message to append to
      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);
      
      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';
      let botContent = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        buffer += decoder.decode(value, { stream: true });
        
        let newlineIndex;
        while ((newlineIndex = buffer.indexOf('\n\n')) >= 0) {
          const event = buffer.slice(0, newlineIndex);
          buffer = buffer.slice(newlineIndex + 2);
          
          if (event.startsWith('data: ')) {
            const dataStr = event.substring(6).trim();
            
            if (dataStr === '[DONE]') {
              setStatus('idle');
              break;
            }
            
            try {
              const data = JSON.parse(dataStr);
              if (data.content) {
                botContent += data.content;
                setMessages(prev => {
                  const updated = [...prev];
                  updated[updated.length - 1] = { 
                    ...updated[updated.length - 1], 
                    content: botContent 
                  };
                  return updated;
                });
              } else if (data.error) {
                throw new Error(data.error);
              }
            } catch (err) {
              console.error("Error parsing chunk:", err);
            }
          }
        }
      }
      
      setStatus('idle');
      
    } catch (err) {
      console.error("Chat error:", err);
      setStatus('error');
    }
  };

  return (
    <div className="chat-container">
      <ChatWindow 
        messages={messages} 
        status={status} 
        onPromptSelect={handleSend}
      />
      <InputBar 
        onSend={handleSend} 
        disabled={status === 'loading' || status === 'streaming'} 
      />
    </div>
  );
}

export default App;
