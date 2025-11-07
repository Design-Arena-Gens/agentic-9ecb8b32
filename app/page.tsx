'use client'

import { useState } from 'react'
import ChatList from './components/ChatList'
import ChatWindow from './components/ChatWindow'
import styles from './page.module.css'

export interface Message {
  id: string
  text: string
  timestamp: Date
  sender: 'user' | 'contact'
}

export interface Chat {
  id: string
  name: string
  avatar: string
  lastMessage: string
  timestamp: Date
  unread: number
  messages: Message[]
}

const initialChats: Chat[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    avatar: '👩‍💼',
    lastMessage: 'See you tomorrow!',
    timestamp: new Date(Date.now() - 5 * 60000),
    unread: 2,
    messages: [
      { id: '1', text: 'Hey! How are you?', timestamp: new Date(Date.now() - 60 * 60000), sender: 'contact' },
      { id: '2', text: "I'm good! How about you?", timestamp: new Date(Date.now() - 55 * 60000), sender: 'user' },
      { id: '3', text: 'Great! Are we still on for tomorrow?', timestamp: new Date(Date.now() - 50 * 60000), sender: 'contact' },
      { id: '4', text: 'Yes, absolutely!', timestamp: new Date(Date.now() - 45 * 60000), sender: 'user' },
      { id: '5', text: 'See you tomorrow!', timestamp: new Date(Date.now() - 5 * 60000), sender: 'contact' },
    ]
  },
  {
    id: '2',
    name: 'Mike Chen',
    avatar: '👨‍💻',
    lastMessage: 'Thanks for the update',
    timestamp: new Date(Date.now() - 2 * 3600000),
    unread: 0,
    messages: [
      { id: '1', text: 'Did you finish the project?', timestamp: new Date(Date.now() - 3 * 3600000), sender: 'contact' },
      { id: '2', text: 'Yes, just sent it over!', timestamp: new Date(Date.now() - 2.5 * 3600000), sender: 'user' },
      { id: '3', text: 'Thanks for the update', timestamp: new Date(Date.now() - 2 * 3600000), sender: 'contact' },
    ]
  },
  {
    id: '3',
    name: 'Emma Wilson',
    avatar: '👩‍🎨',
    lastMessage: 'The design looks amazing!',
    timestamp: new Date(Date.now() - 24 * 3600000),
    unread: 0,
    messages: [
      { id: '1', text: 'Check out the new design', timestamp: new Date(Date.now() - 25 * 3600000), sender: 'user' },
      { id: '2', text: 'The design looks amazing!', timestamp: new Date(Date.now() - 24 * 3600000), sender: 'contact' },
    ]
  },
  {
    id: '4',
    name: 'Alex Rivera',
    avatar: '👨‍🔬',
    lastMessage: "Let's catch up soon",
    timestamp: new Date(Date.now() - 2 * 24 * 3600000),
    unread: 1,
    messages: [
      { id: '1', text: 'Long time no see!', timestamp: new Date(Date.now() - 2 * 24 * 3600000 - 3600000), sender: 'contact' },
      { id: '2', text: 'I know! We should meet up', timestamp: new Date(Date.now() - 2 * 24 * 3600000 - 1800000), sender: 'user' },
      { id: '3', text: "Let's catch up soon", timestamp: new Date(Date.now() - 2 * 24 * 3600000), sender: 'contact' },
    ]
  },
  {
    id: '5',
    name: 'Jessica Park',
    avatar: '👩‍🏫',
    lastMessage: 'Happy to help anytime!',
    timestamp: new Date(Date.now() - 3 * 24 * 3600000),
    unread: 0,
    messages: [
      { id: '1', text: 'Can you help me with something?', timestamp: new Date(Date.now() - 3 * 24 * 3600000 - 7200000), sender: 'user' },
      { id: '2', text: 'Of course! What do you need?', timestamp: new Date(Date.now() - 3 * 24 * 3600000 - 7000000), sender: 'contact' },
      { id: '3', text: 'Never mind, I figured it out!', timestamp: new Date(Date.now() - 3 * 24 * 3600000 - 3600000), sender: 'user' },
      { id: '4', text: 'Happy to help anytime!', timestamp: new Date(Date.now() - 3 * 24 * 3600000), sender: 'contact' },
    ]
  },
]

export default function Home() {
  const [chats, setChats] = useState<Chat[]>(initialChats)
  const [selectedChatId, setSelectedChatId] = useState<string | null>('1')

  const selectedChat = chats.find(chat => chat.id === selectedChatId)

  const handleSendMessage = (text: string) => {
    if (!selectedChatId || !text.trim()) return

    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      timestamp: new Date(),
      sender: 'user'
    }

    setChats(prevChats =>
      prevChats.map(chat => {
        if (chat.id === selectedChatId) {
          return {
            ...chat,
            messages: [...chat.messages, newMessage],
            lastMessage: text,
            timestamp: new Date()
          }
        }
        return chat
      })
    )

    // Simulate a response after 1-2 seconds
    setTimeout(() => {
      const responses = [
        "That's interesting!",
        "I see what you mean",
        "Got it, thanks!",
        "Sounds good to me",
        "I'll check it out",
        "Absolutely!",
        "Makes sense",
        "Let me think about that",
      ]
      const randomResponse = responses[Math.floor(Math.random() * responses.length)]

      const responseMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: randomResponse,
        timestamp: new Date(),
        sender: 'contact'
      }

      setChats(prevChats =>
        prevChats.map(chat => {
          if (chat.id === selectedChatId) {
            return {
              ...chat,
              messages: [...chat.messages, responseMessage],
              lastMessage: randomResponse,
              timestamp: new Date(),
              unread: chat.unread + 1
            }
          }
          return chat
        })
      )
    }, 1000 + Math.random() * 1000)
  }

  const handleSelectChat = (chatId: string) => {
    setSelectedChatId(chatId)
    // Mark as read
    setChats(prevChats =>
      prevChats.map(chat =>
        chat.id === chatId ? { ...chat, unread: 0 } : chat
      )
    )
  }

  return (
    <main className={styles.container}>
      <ChatList
        chats={chats}
        selectedChatId={selectedChatId}
        onSelectChat={handleSelectChat}
      />
      <ChatWindow
        chat={selectedChat}
        onSendMessage={handleSendMessage}
      />
    </main>
  )
}
