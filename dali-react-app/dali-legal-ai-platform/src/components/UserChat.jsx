import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, X, Send, Minimize2, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const UserChat = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [message, setMessage] = useState('')
  const [selectedUser, setSelectedUser] = useState(null)
  const [messages, setMessages] = useState([])
  const [isTyping, setIsTyping] = useState(false)

  // Get real user data from localStorage
  const getCurrentUser = () => {
    try {
      const userData = JSON.parse(localStorage.getItem('userData') || '{}')
      return {
        id: userData.id || 'current_user',
        name: userData.name || 'Current User',
        role: userData.role || 'User',
        status: 'online',
        avatar: userData.name ? userData.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'CU'
      }
    } catch (error) {
      return {
        id: 'current_user',
        name: 'Current User',
        role: 'User',
        status: 'online',
        avatar: 'CU'
      }
    }
  }

  // AI User and real users from database
  const onlineUsers = [
    { id: 'ai', name: 'DALI AI Assistant', role: 'AI Legal Assistant', status: 'online', avatar: 'AI', isAI: true },
    getCurrentUser()
  ]

  // Load real messages from localStorage
  const loadMessages = (userId) => {
    try {
      const storedMessages = JSON.parse(localStorage.getItem(`chat_messages_${userId}`) || '[]')
      return storedMessages
    } catch (error) {
      return []
    }
  }

  // Save messages to localStorage
  const saveMessages = (userId, messages) => {
    try {
      localStorage.setItem(`chat_messages_${userId}`, JSON.stringify(messages))
    } catch (error) {
      console.error('Error saving messages:', error)
    }
  }

  const quickActions = [
    'Draft a contract',
    'Research case law',
    'Analyze document',
    'Legal advice',
    'Court simulation',
    'Database query'
  ]

  const handleSendMessage = async () => {
    if (!message.trim() || !selectedUser) return

    const newMessage = {
      id: Date.now(),
      sender: 'You',
      content: message,
      timestamp: new Date()
    }

    const updatedMessages = [...messages, newMessage]
    setMessages(updatedMessages)
    saveMessages(selectedUser.id, updatedMessages)
    setMessage('')
    setIsTyping(true)

    // Handle AI vs regular user responses
    setTimeout(() => {
      let responseContent = ''
      if (selectedUser.isAI) {
        responseContent = 'I understand your request. Let me help you with that legal matter. I can assist with contract drafting, legal research, document analysis, and more.'
      } else {
        responseContent = 'Thanks for the message! I\'ll get back to you soon.'
      }
      
      const userResponse = {
        id: Date.now() + 1,
        sender: selectedUser.name,
        content: responseContent,
        timestamp: new Date()
      }
      const finalMessages = [...updatedMessages, userResponse]
      setMessages(finalMessages)
      saveMessages(selectedUser.id, finalMessages)
      setIsTyping(false)
    }, 2000)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleUserSelect = (user) => {
    setSelectedUser(user)
    const userMessages = loadMessages(user.id)
    setMessages(userMessages)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'bg-green-500'
      case 'away': return 'bg-yellow-500'
      case 'busy': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <>
      {/* Chat Widget Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="fixed bottom-6 right-20 z-50"
          >
            <Button
              onClick={() => setIsOpen(true)}
              className="w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg dali-hover-lift"
              size="lg"
            >
              <Users className="w-6 h-6" />
            </Button>
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
            <Badge className="absolute -top-1 -left-1 bg-red-500 text-white text-xs">
              {onlineUsers.filter(u => u.status === 'online').length}
            </Badge>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-6 right-20 z-50 w-96 h-[500px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)]"
          >
            <Card className="h-full flex flex-col dali-card-shadow">
              {/* Header */}
              <CardHeader className="flex-shrink-0 pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                      <Users className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Team Chat</CardTitle>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-xs text-muted-foreground">
                          {onlineUsers.filter(u => u.status === 'online').length} online
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsMinimized(!isMinimized)}
                      className="w-8 h-8 p-0"
                    >
                      <Minimize2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsOpen(false)}
                      className="w-8 h-8 p-0"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <AnimatePresence>
                {!isMinimized && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex flex-col flex-1 min-h-0"
                  >
                    {!selectedUser ? (
                      /* User List */
                      <CardContent className="flex-1 overflow-y-auto p-4">
                        <h3 className="text-sm font-medium mb-3">Online Users</h3>
                        <div className="space-y-2">
                          {onlineUsers.map((user) => (
                            <motion.div
                              key={user.id}
                              whileHover={{ scale: 1.02 }}
                              className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                              onClick={() => handleUserSelect(user)}
                            >
                              <div className="relative">
                                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium">
                                  {user.avatar}
                                </div>
                                <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(user.status)}`}></div>
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium">{user.name}</p>
                                <p className="text-xs text-muted-foreground">{user.role}</p>
                              </div>
                              <Badge variant={user.status === 'online' ? 'default' : 'secondary'} className="text-xs">
                                {user.status}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    ) : (
                      /* Chat with Selected User */
                      <>
                        {/* Chat Header */}
                        <div className="px-4 py-2 border-b border-border flex items-center space-x-3">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedUser(null)}
                            className="p-1"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                          <div className="relative">
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium">
                              {selectedUser.avatar}
                            </div>
                            <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(selectedUser.status)}`}></div>
                          </div>
                          <div>
                            <p className="text-sm font-medium">{selectedUser.name}</p>
                            <p className="text-xs text-muted-foreground">{selectedUser.role}</p>
                          </div>
                        </div>

                        {/* Messages */}
                        <CardContent className="flex-1 overflow-y-auto space-y-4 p-4">
                          {messages.map((msg) => (
                            <motion.div
                              key={msg.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className={`flex ${msg.sender === 'You' ? 'justify-end' : 'justify-start'}`}
                            >
                              <div
                                className={`max-w-[80%] p-3 rounded-lg ${
                                  msg.sender === 'You'
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-muted text-muted-foreground'
                                }`}
                              >
                                <p className="text-sm">{msg.content}</p>
                                <p className="text-xs opacity-70 mt-1">
                                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                              </div>
                            </motion.div>
                          ))}

                          {/* Typing Indicator */}
                          {isTyping && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="flex justify-start"
                            >
                              <div className="bg-muted text-muted-foreground p-3 rounded-lg">
                                <div className="flex space-x-1">
                                  <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                                  <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                  <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </CardContent>

                        {/* Quick Actions for AI */}
                        {selectedUser.isAI && messages.length <= 1 && (
                          <div className="px-4 pb-2">
                            <p className="text-xs text-muted-foreground mb-2">Quick actions:</p>
                            <div className="flex flex-wrap gap-1">
                              {quickActions.map((action, index) => (
                                <Button
                                  key={index}
                                  variant="outline"
                                  size="sm"
                                  className="text-xs h-7"
                                  onClick={() => setMessage(action)}
                                >
                                  {action}
                                </Button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Input */}
                        <div className="p-4 border-t border-border">
                          <div className="flex space-x-2">
                            <Input
                              placeholder={`Message ${selectedUser.name}...`}
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              onKeyPress={handleKeyPress}
                              className="flex-1"
                            />
                            <Button
                              onClick={handleSendMessage}
                              disabled={!message.trim() || isTyping}
                              size="sm"
                              className="px-3"
                            >
                              <Send className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default UserChat
