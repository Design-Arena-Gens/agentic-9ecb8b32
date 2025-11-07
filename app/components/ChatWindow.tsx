import { useState, useRef, useEffect } from 'react'
import { Chat } from '../page'
import { format } from 'date-fns'
import styles from './ChatWindow.module.css'

interface ChatWindowProps {
  chat?: Chat
  onSendMessage: (text: string) => void
}

export default function ChatWindow({ chat, onSendMessage }: ChatWindowProps) {
  const [inputText, setInputText] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [chat?.messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputText.trim()) {
      onSendMessage(inputText)
      setInputText('')
    }
  }

  if (!chat) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>💬</div>
          <h2>WhatsApp Messenger</h2>
          <p>Select a chat to start messaging</p>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.contactInfo}>
          <div className={styles.avatar}>{chat.avatar}</div>
          <div>
            <div className={styles.contactName}>{chat.name}</div>
            <div className={styles.status}>online</div>
          </div>
        </div>
        <div className={styles.headerIcons}>
          <button className={styles.iconButton}>🔍</button>
          <button className={styles.iconButton}>⋮</button>
        </div>
      </div>

      <div className={styles.messagesContainer}>
        <div className={styles.messages}>
          {chat.messages.map(message => (
            <div
              key={message.id}
              className={`${styles.message} ${
                message.sender === 'user' ? styles.sent : styles.received
              }`}
            >
              <div className={styles.messageContent}>
                <span className={styles.messageText}>{message.text}</span>
                <span className={styles.messageTime}>
                  {format(message.timestamp, 'HH:mm')}
                </span>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <form className={styles.inputContainer} onSubmit={handleSubmit}>
        <button type="button" className={styles.iconButton}>😊</button>
        <button type="button" className={styles.iconButton}>📎</button>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type a message"
          className={styles.input}
        />
        <button type="submit" className={styles.sendButton}>
          {inputText.trim() ? '➤' : '🎤'}
        </button>
      </form>
    </div>
  )
}
