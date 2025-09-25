import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, BookOpen, Download, Star, Clock, X, Send } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { chatService } from '../services/chat'
import { aiService } from '../services/aiService'
import { useAIProvider } from '../contexts/AIProviderContext'

const LegalResearch = () => {
  const { aiProvider } = useAIProvider()
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [searchResults, setSearchResults] = useState([])
  const [error, setError] = useState('')
  const [selectedResult, setSelectedResult] = useState(null)
  const [chatMessage, setChatMessage] = useState('')
  const [chatMessages, setChatMessages] = useState([])
  const [isChatting, setIsChatting] = useState(false)
  const [aiSummary, setAiSummary] = useState('')

  const mockSearchResults = [
    {
      id: 1,
      title: 'Smith v. Jones',
      relevance: 85,
      jurisdiction: 'Federal Court',
      date: '2023',
      summary: 'Landmark case regarding contract interpretation and breach of contract remedies...',
      type: 'Case Law',
      fullText: 'This case established important precedents in contract law regarding the interpretation of ambiguous terms and the remedies available for breach of contract. The court held that when contract terms are ambiguous, extrinsic evidence may be considered to determine the parties\' intent. Furthermore, the court clarified that monetary damages are the preferred remedy for breach of contract, with specific performance being available only in limited circumstances where monetary damages would be inadequate.'
    },
    {
      id: 2,
      title: 'Brown v. Williams',
      relevance: 78,
      jurisdiction: 'State Court',
      date: '2022',
      summary: 'Important precedent for employment law and wrongful termination claims...',
      type: 'Case Law',
      fullText: 'This employment law case addressed the standards for wrongful termination claims and the burden of proof required for employees to establish discrimination. The court ruled that employees must demonstrate both that they were qualified for their position and that they were treated differently from similarly situated employees. The decision also clarified the scope of at-will employment exceptions in cases involving public policy violations.'
    },
    {
      id: 3,
      title: 'Doe v. Roe',
      relevance: 76,
      jurisdiction: 'Appeals Court',
      date: '2024',
      summary: 'Recent decision on privacy rights and data protection in commercial contexts...',
      type: 'Case Law',
      fullText: 'This recent appellate decision addressed the intersection of privacy rights and commercial data collection practices. The court held that companies collecting personal data must provide clear notice to consumers about their data practices and obtain meaningful consent. The decision also established that consumers have a reasonable expectation of privacy in their personal information, even when voluntarily provided to commercial entities.'
    }
  ]

  const handleExportResults = () => {
    const exportData = {
      searchQuery: searchQuery,
      results: searchResults,
      exportDate: new Date().toISOString()
    }
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `legal_research_${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleReadFullText = (result) => {
    setSelectedResult(result)
    setChatMessages([
      {
        id: 1,
        sender: 'DALI AI',
        content: `I've analyzed "${result.title}". I can help you with analysis, add it to knowledge base, send via email, or answer any questions about this document. What would you like me to do?`,
        timestamp: new Date()
      }
    ])
  }

  const handleSaveResult = (result) => {
    // Simulate saving to bookmarks
    alert(`"${result.title}" has been saved to your bookmarks!`)
  }

  const handleChatSend = async () => {
    if (!chatMessage.trim() || !selectedResult) return

    const userMessage = {
      id: Date.now(),
      sender: 'You',
      content: chatMessage,
      timestamp: new Date()
    }

    setChatMessages(prev => [...prev, userMessage])
    setChatMessage('')
    setIsChatting(true)

    try {
      const messageLower = chatMessage.toLowerCase()
      let aiResponse

      // Handle specific actions
      if (messageLower.includes('knowledge base') || messageLower.includes('add to')) {
        const kbResult = await aiService.addToKnowledgeBase(selectedResult)
        aiResponse = {
          response: kbResult.success 
            ? `✅ Successfully added "${selectedResult.title}" to your knowledge base! It's now searchable and can be referenced in future legal research.`
            : `❌ Failed to add to knowledge base: ${kbResult.message}`,
          actions: ['added_to_knowledge_base']
        }
      } else if (messageLower.includes('email') || messageLower.includes('send')) {
        const emailResult = await aiService.sendEmail(selectedResult, `Analysis of ${selectedResult.title}`)
        aiResponse = {
          response: emailResult.success 
            ? `📧 Email sent successfully! The analysis of "${selectedResult.title}" has been sent to your email address.`
            : `❌ Failed to send email: ${emailResult.message}`,
          actions: ['email_sent']
        }
      } else {
        // Use AI service for general chat
        aiResponse = await aiService.generateChatResponse(
          chatMessage, 
          `Document: ${selectedResult.title}\nContent: ${selectedResult.fullText}`,
          aiProvider
        )
      }

      const aiMessage = {
        id: Date.now() + 1,
        sender: 'DALI AI',
        content: aiResponse.response,
        timestamp: new Date()
      }
      setChatMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.error('Chat error:', error)
      const errorMessage = {
        id: Date.now() + 1,
        sender: 'DALI AI',
        content: 'I apologize, but I encountered an error processing your request. Please try again.',
        timestamp: new Date()
      }
      setChatMessages(prev => [...prev, errorMessage])
    } finally {
      setIsChatting(false)
    }
  }

  const closePopup = () => {
    setSelectedResult(null)
    setChatMessages([])
    setChatMessage('')
  }

  const aiSuggestions = [
    'Show me recent cases on breach of contract',
    'Find employment law precedents from 2023',
    'Search for intellectual property disputes',
    'Recent privacy law developments'
  ]

  const handleSearch = async (query) => {
    setIsSearching(true)
    setSearchQuery(query)
    setError('')
    
    try {
      // Get knowledge base results first
      const knowledgeBaseResults = getKnowledgeBaseResults(query)
      
      // Use AI service with the selected provider for internet results
      const aiResponse = await aiService.generateLegalResearch(query, aiProvider)
      
      // Combine and score results
      const combinedResults = combineAndScoreResults(aiResponse.results, knowledgeBaseResults)
      
      setSearchResults(combinedResults)
      setAiSummary(aiResponse.aiSummary)
    } catch (err) {
      console.error('Legal research error:', err)
      setError(`AI service error: ${err.message}. Please check your ${aiProvider === 'openai' ? 'OpenAI API key' : 'Ollama connection'} and try again.`)
    } finally {
      setIsSearching(false)
    }
  }

  const getKnowledgeBaseResults = (query) => {
    try {
      const knowledgeBase = JSON.parse(localStorage.getItem('knowledgeBase') || '[]')
      const queryLower = query.toLowerCase()
      
      return knowledgeBase
        .filter(doc => 
          doc.title.toLowerCase().includes(queryLower) ||
          doc.summary.toLowerCase().includes(queryLower) ||
          doc.fullText.toLowerCase().includes(queryLower)
        )
        .map(doc => ({
          ...doc,
          source: 'Knowledge Base',
          relevance: calculateRelevance(doc, query),
          id: `kb_${doc.id}`
        }))
        .sort((a, b) => b.relevance - a.relevance)
    } catch (error) {
      console.error('Error getting knowledge base results:', error)
      return []
    }
  }

  const calculateRelevance = (doc, query) => {
    const queryLower = query.toLowerCase()
    let score = 0
    
    // Title match gets highest score
    if (doc.title.toLowerCase().includes(queryLower)) score += 40
    
    // Summary match gets medium score
    if (doc.summary.toLowerCase().includes(queryLower)) score += 30
    
    // Full text match gets lower score
    if (doc.fullText.toLowerCase().includes(queryLower)) score += 20
    
    // Recent documents get bonus
    const docDate = new Date(doc.date)
    const now = new Date()
    const daysDiff = (now - docDate) / (1000 * 60 * 60 * 24)
    if (daysDiff < 30) score += 10
    
    return Math.min(score, 100)
  }

  const combineAndScoreResults = (internetResults, kbResults) => {
    // Add source and adjust scores for internet results
    const internetWithSource = internetResults.map(result => ({
      ...result,
      source: 'Internet',
      relevance: Math.min(result.relevance + 5, 100) // Slight boost for internet results
    }))
    
    // Combine and sort by relevance
    const allResults = [...kbResults, ...internetWithSource]
    return allResults.sort((a, b) => b.relevance - a.relevance)
  }

  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-foreground dali-heading">Legal Research</h1>
        <p className="text-muted-foreground mt-1">AI-powered legal research with natural language queries</p>
      </motion.div>

      {/* Search Interface */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="space-y-4"
      >
        <Card className="dali-card-shadow">
          <CardContent className="p-6">
            {error && (
              <div className="mb-4 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
                {error}
              </div>
            )}
            <div className="flex space-x-4">
              <div className="flex-1">
                <Input
                  placeholder="Search for case law, statutes, regulations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-12 text-lg"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
                />
              </div>
              <Button 
                size="lg" 
                className="px-8"
                onClick={() => handleSearch(searchQuery)}
                disabled={isSearching}
              >
                {isSearching ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Searching...</span>
                  </div>
                ) : (
                  <>
                    <Search className="w-5 h-5 mr-2" />
                    Search
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* AI Suggestions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">AI Assistant Suggestions</CardTitle>
            <CardDescription>Try these common legal research queries</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {aiSuggestions.map((suggestion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleSearch(suggestion)}
                  className="text-sm"
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Filter className="w-5 h-5 mr-2" />
                Filters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Jurisdiction</h4>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Federal Court</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">State Court</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Appeals Court</span>
                  </label>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Date Range</h4>
                <div className="space-y-2">
                  <Input type="date" className="text-sm" />
                  <Input type="date" className="text-sm" />
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Document Type</h4>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Case Law</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Statutes</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Regulations</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Search Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <CardTitle>Search Results</CardTitle>
              <CardDescription>Found {searchResults.length} relevant documents</CardDescription>
            </CardHeader>
            <CardContent>
              {/* AI Summary */}
              {aiSummary && (
                <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">AI Analysis Summary</h4>
                  <p className="text-sm text-blue-800 dark:text-blue-200">{aiSummary}</p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 mt-2">
                    Powered by {aiProvider === 'openai' ? 'OpenAI GPT-4' : 'Ollama Local LLM'}
                  </p>
                </div>
              )}
              
              <div className="space-y-4">
                {searchResults.map((result) => (
                  <div key={result.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-foreground">{result.title}</h3>
                      <Badge variant="secondary" className="ml-2">
                        {result.relevance}%
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                      <Badge variant="outline">{result.jurisdiction}</Badge>
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {result.date}
                      </span>
                      <Badge variant="outline">{result.type}</Badge>
                      <Badge variant={result.source === 'Knowledge Base' ? 'default' : 'secondary'}>
                        {result.source}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{result.summary}</p>
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="outline" onClick={() => handleReadFullText(result)}>
                        <BookOpen className="w-4 h-4 mr-1" />
                        Read Full Text
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleSaveResult(result)}>
                        <Star className="w-4 h-4 mr-1" />
                        Save
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Saved Research */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Saved Research</CardTitle>
              <CardDescription>Your bookmarked documents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 border border-border rounded-lg">
                  <h4 className="font-medium text-sm">Contract Law Research</h4>
                  <p className="text-xs text-muted-foreground">5 documents</p>
                </div>
                <div className="p-3 border border-border rounded-lg">
                  <h4 className="font-medium text-sm">Employment Cases</h4>
                  <p className="text-xs text-muted-foreground">3 documents</p>
                </div>
              </div>
              
              <div className="mt-4">
                <h4 className="font-medium mb-2">Export</h4>
                <Button size="sm" variant="outline" className="w-full" onClick={handleExportResults}>
                  <Download className="w-4 h-4 mr-1" />
                  Export Results
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Document Popup Modal */}
      <AnimatePresence>
        {selectedResult && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={closePopup}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-background rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b">
                <div>
                  <h2 className="text-xl font-semibold">{selectedResult.title}</h2>
                  <p className="text-sm text-muted-foreground">
                    {selectedResult.jurisdiction} • {selectedResult.date} • {selectedResult.type}
                  </p>
                </div>
                <Button variant="ghost" size="sm" onClick={closePopup}>
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-hidden flex flex-col">
                {/* Document Text */}
                <div className="flex-1 overflow-y-auto p-6">
                  <div className="prose max-w-none">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {selectedResult.fullText}
                    </p>
                  </div>
                </div>

                {/* AI Chat Section */}
                <div className="border-t bg-muted/30">
                  <div className="p-4">
                    <h3 className="font-medium mb-3">AI Assistant</h3>
                    
                    {/* Chat Messages */}
                    <div className="max-h-48 overflow-y-auto mb-4 space-y-3">
                      {chatMessages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'You' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[80%] p-3 rounded-lg ${
                            msg.sender === 'You' 
                              ? 'bg-primary text-primary-foreground' 
                              : 'bg-background border'
                          }`}>
                            <p className="text-sm">{msg.content}</p>
                            <p className="text-xs opacity-70 mt-1">
                              {msg.sender} • {msg.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      ))}
                      {isChatting && (
                        <div className="flex justify-start">
                          <div className="bg-background border p-3 rounded-lg">
                            <p className="text-sm text-muted-foreground">DALI AI is typing...</p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Chat Input */}
                    <div className="flex space-x-2">
                      <Input
                        value={chatMessage}
                        onChange={(e) => setChatMessage(e.target.value)}
                        placeholder="Ask me to analyze, add to knowledge base, send via email..."
                        className="flex-1"
                        onKeyPress={(e) => e.key === 'Enter' && handleChatSend()}
                      />
                      <Button onClick={handleChatSend} disabled={!chatMessage.trim() || isChatting}>
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default LegalResearch
