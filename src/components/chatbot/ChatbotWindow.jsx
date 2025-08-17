import React, { useState, useRef, useEffect } from 'react';
import { getResponse } from '../../services/chatbotLogic';
import SuggestionPills from './SuggestionPills';

// --- STYLES ---
const windowStyles = {
  position: 'fixed',
  bottom: '100px',
  right: '30px',
  width: '350px',
  height: '500px',
  backgroundColor: 'white',
  borderRadius: '10px',
  boxShadow: '0 5px 20px rgba(0,0,0,0.3)',
  display: 'flex',
  flexDirection: 'column',
  zIndex: 1000,
};
const headerStyles = {
  backgroundColor: '#007bff',
  color: 'white',
  padding: '15px',
  borderTopLeftRadius: '10px',
  borderTopRightRadius: '10px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};
const closeButtonStyles = {
  background: 'none',
  border: 'none',
  color: 'white',
  fontSize: '20px',
  cursor: 'pointer',
};
const messagesContainerStyles = {
  flexGrow: 1,
  padding: '15px',
  overflowY: 'auto',
  display: 'flex',
  flexDirection: 'column',
};
const messageStyles = {
  padding: '10px 15px',
  borderRadius: '18px',
  marginBottom: '10px',
  maxWidth: '80%',
  lineHeight: '1.4',
};
const botMessageStyles = {
  ...messageStyles,
  backgroundColor: '#f1f0f0',
  alignSelf: 'flex-start',
};
const userMessageStyles = {
  ...messageStyles,
  backgroundColor: '#007bff',
  color: 'white',
  alignSelf: 'flex-end',
};
const formStyles = {
  display: 'flex',
  padding: '10px',
  borderTop: '1px solid #eee',
};
const inputStyles = {
  flexGrow: 1,
  border: 'none',
  padding: '10px',
  borderRadius: '5px',
  marginRight: '10px',
};
const sendButtonStyles = {
  border: 'none',
  backgroundColor: '#007bff',
  color: 'white',
  padding: '0 15px',
  borderRadius: '5px',
  cursor: 'pointer',
};

// --- COMPONENT ---
function ChatbotWindow({ isOpen, onClose }) {
  const [messages, setMessages] = useState([]);
  const [currentPills, setCurrentPills] = useState([]);
  const [userInput, setUserInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const initializeChat = async () => {
        const initialResponse = await getResponse('initial');
        setMessages([{ from: 'bot', text: initialResponse.response }]);
        setCurrentPills(initialResponse.pills);
      };
      initializeChat();
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  
  const handleSendMessage = async (text) => {
    if (!text.trim()) return;
    const userMessage = { from: 'user', text: text };
    setMessages(prev => [...prev, userMessage]);
    setUserInput('');
    setCurrentPills([]);

    const botResponse = await getResponse(text);
    const botMessage = { from: 'bot', text: botResponse.response };
    
    setMessages(prev => [...prev, botMessage]);
    setCurrentPills(botResponse.pills);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(userInput);
  };

  if (!isOpen) return null;

  return (
    <div style={windowStyles}>
      <div style={headerStyles}>
        <h3 style={{ margin: 0 }}>Hostel Helper</h3>
        <button style={closeButtonStyles} onClick={onClose}>&times;</button>
      </div>
      
      <div style={messagesContainerStyles}>
        {messages.map((msg, index) => (
          <div key={index} style={msg.from === 'bot' ? botMessageStyles : userMessageStyles}>
            <div dangerouslySetInnerHTML={{ __html: msg.text }} />
          </div>
        ))}
        <SuggestionPills suggestions={currentPills} onPillClick={handleSendMessage} />
        <div ref={messagesEndRef} />
      </div>

      <form style={formStyles} onSubmit={handleFormSubmit}>
        <input
          type="text"
          style={inputStyles}
          placeholder="Type or click an option..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
        />
        <button type="submit" style={sendButtonStyles}>Send</button>
      </form>
    </div>
  );
}

export default ChatbotWindow;