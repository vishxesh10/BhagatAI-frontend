import React from 'react';

const EmptyState = ({ onPromptSelect }) => {
  const prompts = [
    "How do I overcome the fear of failure in life?",
    "Humein apni aawaz uthane ki himmat kahan se milti hai?",
    "How can a student truly contribute to the nation today?"
  ];

  return (
    <div className="empty-state">
      <h1 className="font-cinzel text-gold mb-2" style={{ fontSize: '2.5rem', letterSpacing: '2px' }}>
        BHAGAT SINGH
      </h1>
      <p className="text-muted mb-4" style={{ letterSpacing: '1px' }}>
        Revolutionary · Visionary Thinker · 1907–1931
      </p>
      
      <div className="my-5 px-4" style={{ maxWidth: '600px' }}>
        <p className="font-cinzel" style={{ fontStyle: 'italic', fontSize: '1.25rem', lineHeight: '1.6' }}>
          "They may kill me, but they cannot kill my ideas. They can crush my body, but they will not be able to crush my spirit."
        </p>
      </div>

      <div className="w-100 mt-4 d-flex flex-column align-items-center">
        {prompts.map((prompt, i) => (
          <button 
            key={i} 
            className="suggested-prompt shadow-sm"
            onClick={() => onPromptSelect(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default EmptyState;
