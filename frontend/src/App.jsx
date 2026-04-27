import { useState, useRef, useEffect } from 'react'

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #0a0a0f;
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .chat-root {
    width: 100%;
    max-width: 720px;
    height: 100vh;
    max-height: 860px;
    display: flex;
    flex-direction: column;
    background: #0e0e16;
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.03);
  }

  .chat-header {
    padding: 20px 28px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid rgba(255,255,255,0.05);
    background: rgba(255,255,255,0.02);
  }

  .chat-header-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #4ade80;
    box-shadow: 0 0 8px #4ade80;
    animation: pulse 2.5s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; box-shadow: 0 0 8px #4ade80; }
    50% { opacity: 0.5; box-shadow: 0 0 4px #4ade80; }
  }

  .chat-title {
    font-size: 15px;
    font-weight: 500;
    color: #f0f0f5;
    letter-spacing: -0.01em;
  }

  .chat-subtitle {
    font-size: 12px;
    color: rgba(255,255,255,0.3);
    font-weight: 300;
  }

  .clear-btn {
    background: none;
    border: 1px solid rgba(255,255,255,0.08);
    color: rgba(255,255,255,0.35);
    font-size: 12px;
    font-family: 'DM Sans', sans-serif;
    padding: 6px 14px;
    border-radius: 20px;
    cursor: pointer;
    transition: all 0.2s ease;
    letter-spacing: 0.02em;
  }

  .clear-btn:hover {
    border-color: rgba(255,255,255,0.2);
    color: rgba(255,255,255,0.7);
    background: rgba(255,255,255,0.04);
  }

  .messages-area {
    flex: 1;
    overflow-y: auto;
    padding: 24px 28px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    scroll-behavior: smooth;
  }

  .messages-area::-webkit-scrollbar { width: 4px; }
  .messages-area::-webkit-scrollbar-track { background: transparent; }
  .messages-area::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 4px; }

  .empty-state {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    color: rgba(255,255,255,0.18);
    text-align: center;
    padding: 40px;
  }

  .empty-icon {
    font-size: 36px;
    opacity: 0.5;
  }

  .empty-state p {
    font-size: 14px;
    font-weight: 300;
    line-height: 1.6;
  }

  .message-row {
    display: flex;
    gap: 12px;
    align-items: flex-end;
    animation: msgIn 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
    opacity: 0;
    transform: translateY(8px);
  }

  @keyframes msgIn {
    to { opacity: 1; transform: translateY(0); }
  }

  .message-row.user {
    flex-direction: row-reverse;
  }

  .avatar {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 600;
    flex-shrink: 0;
    letter-spacing: 0.02em;
  }

  .avatar.bot {
    background: linear-gradient(135deg, #7c3aed, #4f46e5);
    color: #fff;
    font-family: 'DM Mono', monospace;
  }

  .avatar.user {
    background: linear-gradient(135deg, #0ea5e9, #06b6d4);
    color: #fff;
  }

  .bubble {
    max-width: 72%;
    padding: 12px 16px;
    border-radius: 18px;
    font-size: 14px;
    line-height: 1.6;
    font-weight: 400;
    word-break: break-word;
  }

  .bubble.bot {
    background: rgba(255,255,255,0.05);
    color: rgba(255,255,255,0.85);
    border: 1px solid rgba(255,255,255,0.06);
    border-bottom-left-radius: 6px;
  }

  .bubble.user {
    background: linear-gradient(135deg, #0ea5e9, #06b6d4);
    color: #fff;
    border-bottom-right-radius: 6px;
    box-shadow: 0 4px 16px rgba(6, 182, 212, 0.2);
  }

  .typing-bubble {
    display: flex;
    gap: 5px;
    align-items: center;
    padding: 14px 18px;
  }

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: rgba(255,255,255,0.35);
    animation: bounce 1.2s ease-in-out infinite;
  }

  .dot:nth-child(2) { animation-delay: 0.15s; }
  .dot:nth-child(3) { animation-delay: 0.3s; }

  @keyframes bounce {
    0%, 80%, 100% { transform: translateY(0); opacity: 0.35; }
    40% { transform: translateY(-6px); opacity: 0.9; }
  }

  .input-area {
    padding: 16px 20px 20px;
    border-top: 1px solid rgba(255,255,255,0.05);
    background: rgba(0,0,0,0.2);
  }

  .input-row {
    display: flex;
    align-items: flex-end;
    gap: 10px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 16px;
    padding: 10px 12px 10px 18px;
    transition: border-color 0.2s ease;
  }

  .input-row:focus-within {
    border-color: rgba(6, 182, 212, 0.4);
    box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.06);
  }

  .text-input {
    flex: 1;
    background: none;
    border: none;
    outline: none;
    color: rgba(255,255,255,0.85);
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 400;
    resize: none;
    line-height: 1.5;
    max-height: 100px;
    padding: 2px 0;
  }

  .text-input::placeholder { color: rgba(255,255,255,0.2); }

  .send-btn {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    border: none;
    background: linear-gradient(135deg, #0ea5e9, #06b6d4);
    color: #fff;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all 0.2s ease;
    box-shadow: 0 2px 10px rgba(6, 182, 212, 0.3);
  }

  .send-btn:hover:not(:disabled) {
    transform: scale(1.05);
    box-shadow: 0 4px 16px rgba(6, 182, 212, 0.45);
  }

  .send-btn:disabled {
    opacity: 0.3;
    cursor: default;
    box-shadow: none;
  }

  .send-btn svg { width: 16px; height: 16px; }
`

function Message({ msg }) {
  const isUser = msg.sender === 'You'
  return (
    <div className={`message-row ${isUser ? 'user' : ''}`}>
      <div className={`avatar ${isUser ? 'user' : 'bot'}`}>
        {isUser ? 'U' : 'AI'}
      </div>
      <div className={`bubble ${isUser ? 'user' : 'bot'}`}>{msg.text}</div>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="message-row">
      <div className="avatar bot">AI</div>
      <div className="bubble bot typing-bubble">
        <div className="dot" />
        <div className="dot" />
        <div className="dot" />
      </div>
    </div>
  )
}

export default function App() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])
  const [isTyping, setIsTyping] = useState(false)
  const bottomRef = useRef(null)
  const textareaRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = async () => {
    if (!message.trim() || isTyping) return
    const currentMessage = message.trim()
    setMessages(prev => [...prev, { sender: 'You', text: currentMessage }])
    setMessage('')
    setIsTyping(true)
    try {
      const response = await fetch('http://localhost:5000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentMessage })
      })
      const data = await response.json()
      setMessages(prev => [...prev, { sender: 'Bot', text: data.reply }])
    } catch {
      setMessages(prev => [...prev, { sender: 'Bot', text: 'Something went wrong. Please try again.' }])
    } finally {
      setIsTyping(false)
    }
  }

  const clearChat = async () => {
    try {
      await fetch('http://localhost:5000/clear', { method: 'POST' })
    } catch {}
    setMessages([])
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const handleInput = (e) => {
    setMessage(e.target.value)
    e.target.style.height = 'auto'
    e.target.style.height = Math.min(e.target.scrollHeight, 100) + 'px'
  }

  return (
    <>
      <style>{styles}</style>
      <div className="chat-root">
        <div className="chat-header">
          <div className="chat-header-left">
            <div className="status-dot" />
            <div>
              <div className="chat-title">AI Assistant</div>
              <div className="chat-subtitle">Always here to help</div>
            </div>
          </div>
          <button className="clear-btn" onClick={clearChat}>Clear chat</button>
        </div>

        <div className="messages-area">
          {messages.length === 0 && !isTyping ? (
            <div className="empty-state">
              <div className="empty-icon">✦</div>
              <p>Start a conversation.<br />Ask me anything.</p>
            </div>
          ) : (
            messages.map((msg, i) => <Message key={i} msg={msg} />)
          )}
          {isTyping && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        <div className="input-area">
          <div className="input-row">
            <textarea
              ref={textareaRef}
              className="text-input"
              value={message}
              onChange={handleInput}
              onKeyDown={handleKeyDown}
              placeholder="Message…"
              rows={1}
            />
            <button className="send-btn" onClick={sendMessage} disabled={!message.trim() || isTyping}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 2L11 13" /><path d="M22 2L15 22 11 13 2 9l20-7z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}