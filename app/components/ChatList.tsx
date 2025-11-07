import { Chat } from '../page'
import { formatDistanceToNow } from 'date-fns'
import styles from './ChatList.module.css'

interface ChatListProps {
  chats: Chat[]
  selectedChatId: string | null
  onSelectChat: (chatId: string) => void
}

export default function ChatList({ chats, selectedChatId, onSelectChat }: ChatListProps) {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>WhatsApp</h1>
        <div className={styles.icons}>
          <button className={styles.iconButton}>💬</button>
          <button className={styles.iconButton}>⋮</button>
        </div>
      </div>

      <div className={styles.search}>
        <input
          type="text"
          placeholder="Search or start new chat"
          className={styles.searchInput}
        />
      </div>

      <div className={styles.chatList}>
        {chats.map(chat => (
          <div
            key={chat.id}
            className={`${styles.chatItem} ${selectedChatId === chat.id ? styles.active : ''}`}
            onClick={() => onSelectChat(chat.id)}
          >
            <div className={styles.avatar}>{chat.avatar}</div>
            <div className={styles.chatInfo}>
              <div className={styles.chatHeader}>
                <span className={styles.chatName}>{chat.name}</span>
                <span className={styles.timestamp}>
                  {formatDistanceToNow(chat.timestamp, { addSuffix: false })}
                </span>
              </div>
              <div className={styles.chatPreview}>
                <span className={styles.lastMessage}>{chat.lastMessage}</span>
                {chat.unread > 0 && (
                  <span className={styles.unreadBadge}>{chat.unread}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
