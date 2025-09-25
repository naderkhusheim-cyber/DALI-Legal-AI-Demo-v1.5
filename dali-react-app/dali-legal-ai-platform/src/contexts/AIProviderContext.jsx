import { createContext, useContext, useState, useEffect } from 'react'

const AIProviderContext = createContext()

export const useAIProvider = () => {
  const context = useContext(AIProviderContext)
  if (!context) {
    throw new Error('useAIProvider must be used within an AIProviderProvider')
  }
  return context
}

export const AIProviderProvider = ({ children }) => {
  const [aiProvider, setAiProvider] = useState('openai') // Default to OpenAI

  // Load AI provider from localStorage on mount
  useEffect(() => {
    const savedProvider = localStorage.getItem('aiProvider')
    if (savedProvider) {
      setAiProvider(savedProvider)
    }
  }, [])

  // Save AI provider to localStorage when it changes
  const updateAIProvider = (provider) => {
    setAiProvider(provider)
    localStorage.setItem('aiProvider', provider)
  }

  const value = {
    aiProvider,
    setAiProvider: updateAIProvider
  }

  return (
    <AIProviderContext.Provider value={value}>
      {children}
    </AIProviderContext.Provider>
  )
}
