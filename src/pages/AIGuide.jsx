import React, { useState } from 'react';
import { Send, Bot, User } from 'lucide-react';

export default function AIGuide() {
  const [messages, setMessages] = useState([
    { 
      sender: 'bot', 
      text: 'Namaste! I am your AI Heritage Guide. Ask me about any Indian monument, temple, or natural site!' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    // 1. Add the user's message to the chat
    const userMessage = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // 2. Simulate AI processing time (We will replace this with a real backend API call later)
    setTimeout(() => {
      let botResponse = "I'm still learning, but I can help you with history, timings, and ticket details of Indian heritage sites.";

      // Mocking the specific Somnath Temple example from your project requirements
      if (input.toLowerCase().includes('somnath')) {
        botResponse = `**Somnath Temple, Gujarat**\n\n
        **Historical background:** It is the first among the twelve Aadi Jyotirlinga shrines of Shiva. The temple has been reconstructed several times in the past after repeated destruction.\n
        **Religious significance:** A highly revered pilgrimage site representing eternity.\n
        **Best visiting time:** October to March is ideal. Daily Aarti happens at 7:00 AM, 12:00 Noon, and 7:00 PM.\n
        **Nearby attractions:** Bhalka Tirth, Triveni Sangam, and the Somnath Beach.`;
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  // Helper function to format the bot's text (handles simple bolding and line breaks)
  const formatText = (text) => {
    return text.split('\n').map((line, i) => {
      const boldParsed = line.split('**').map((chunk, index) => 
        index % 2 === 1 ? <strong key={index}>{chunk}</strong> : chunk
      );
      return <span key={i}>{boldParsed}<br/></span>;
    });
  };

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', border: '1px solid #e5e7eb', borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '70vh' }}>
      
      {/* Chat Header */}
      <div style={{ backgroundColor: '#1e3a8a', color: 'white', padding: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Bot size={28} />
        <h2 style={{ margin: 0, fontSize: '1.2rem' }}>AI Smart Heritage Guide</h2>
      </div>

      {/* Chat Messages Area */}
      <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', backgroundColor: '#f9fafb', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ 
            display: 'flex', 
            justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
            gap: '10px'
          }}>
            {msg.sender === 'bot' && (
              <div style={{ backgroundColor: '#e0e7ff', padding: '8px', borderRadius: '50%', height: 'fit-content' }}>
                <Bot size={20} color="#1e3a8a" />
              </div>
            )}
            
            <div style={{
              maxWidth: '75%',
              padding: '12px 16px',
              borderRadius: '12px',
              backgroundColor: msg.sender === 'user' ? '#1e3a8a' : 'white',
              color: msg.sender === 'user' ? 'white' : '#1f2937',
              border: msg.sender === 'bot' ? '1px solid #e5e7eb' : 'none',
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
              lineHeight: '1.5'
            }}>
              {formatText(msg.text)}
            </div>

            {msg.sender === 'user' && (
              <div style={{ backgroundColor: '#1e3a8a', padding: '8px', borderRadius: '50%', height: 'fit-content' }}>
                <User size={20} color="white" />
              </div>
            )}
          </div>
        ))}
        {isTyping && <div style={{ color: '#6b7280', fontSize: '0.9rem', paddingLeft: '40px' }}>AI is typing...</div>}
      </div>

      {/* Input Area */}
      <div style={{ padding: '1rem', backgroundColor: 'white', borderTop: '1px solid #e5e7eb', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="e.g., Tell me about Somnath Temple..."
          style={{ flex: 1, padding: '10px 15px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '1rem' }}
        />
        <button 
          onClick={handleSend}
          style={{ backgroundColor: '#1e3a8a', color: 'white', border: 'none', borderRadius: '8px', padding: '0 20px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
}