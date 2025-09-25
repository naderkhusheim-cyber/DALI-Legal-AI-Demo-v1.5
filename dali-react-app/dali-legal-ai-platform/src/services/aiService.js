import api from './api'
import { getSystemPrompt, AI_MODEL_CONFIG } from '../config/aiPrompts'

class AIService {
  async generateLegalResearch(query, provider = 'openai') {
    try {
      // Skip backend API call and go directly to AI model
      return this.callAIModel(query, provider, 'legal_research')
    } catch (error) {
      console.error('AI Legal Research Error:', error)
      throw error
    }
  }

  async callAIModel(query, provider = 'openai', context = 'general') {
    const systemPrompt = this.getSystemPrompt(context, { query })
    
    try {
      if (provider === 'openai') {
        return await this.callOpenAI(systemPrompt, query)
      } else {
        return await this.callOllama(systemPrompt, query)
      }
    } catch (error) {
      console.error('AI Model Error:', error)
      // Show error to user instead of fake response
      throw new Error(`AI service unavailable. Please check your ${provider === 'openai' ? 'OpenAI API key' : 'Ollama connection'}.`)
    }
  }

  getSystemPrompt(context, userContext = {}) {
    return getSystemPrompt(context, userContext)
  }

  async callOpenAI(systemPrompt, userMessage) {
    try {
      console.log('Calling OpenAI API with prompt:', systemPrompt.substring(0, 100) + '...')
      console.log('User message:', userMessage)
      
      // Call OpenAI API directly
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer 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'
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userMessage }
          ],
          temperature: 0.3,
          max_tokens: 4000
        })
      })

      console.log('OpenAI response status:', response.status)

      if (!response.ok) {
        const errorText = await response.text()
        console.error('OpenAI API error response:', errorText)
        throw new Error(`OpenAI API error: ${response.status} - ${errorText}`)
      }

      const data = await response.json()
      console.log('OpenAI response data:', data)
      const aiResponse = data.choices[0].message.content

      // Return the REAL AI response directly
      return {
        results: [
          {
            id: Date.now(),
            title: `AI Legal Research: ${userMessage}`,
            relevance: 98,
            jurisdiction: 'Saudi Arabia',
            date: '2024',
            summary: `Real AI analysis of "${userMessage}" using OpenAI GPT-4.`,
            type: 'AI Analysis',
            fullText: aiResponse,
            aiAnalysis: `This is a real AI-generated response using OpenAI GPT-4 with comprehensive legal analysis.`
          }
        ],
        aiSummary: `I've analyzed your query "${userMessage}" using OpenAI GPT-4. This is a real AI response providing comprehensive legal insights.`
      }
    } catch (error) {
      console.error('OpenAI API Error:', error)
      // Only fallback if API completely fails
      throw error
    }
  }

  async callOllama(systemPrompt, userMessage) {
    try {
      console.log('Calling Ollama API with prompt:', systemPrompt.substring(0, 100) + '...')
      console.log('User message:', userMessage)
      
      // Call Ollama API directly
      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama3:8b',
          prompt: `${systemPrompt}\n\nUser Query: ${userMessage}`,
          stream: false,
          options: {
            temperature: 0.2,
            max_tokens: 4000
          }
        })
      })

      console.log('Ollama response status:', response.status)

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Ollama API error response:', errorText)
        throw new Error(`Ollama API error: ${response.status} - ${errorText}`)
      }

      const data = await response.json()
      console.log('Ollama response data:', data)
      const aiResponse = data.response

      // Return the REAL AI response directly
      return {
        results: [
          {
            id: Date.now(),
            title: `AI Legal Research: ${userMessage}`,
            relevance: 98,
            jurisdiction: 'Saudi Arabia',
            date: '2024',
            summary: `Real AI analysis of "${userMessage}" using Ollama Local LLM.`,
            type: 'AI Analysis',
            fullText: aiResponse,
            aiAnalysis: `This is a real AI-generated response using Ollama Local LLM with comprehensive legal analysis.`
          }
        ],
        aiSummary: `I've analyzed your query "${userMessage}" using Ollama Local LLM. This is a real AI response providing comprehensive legal insights.`
      }
    } catch (error) {
      console.error('Ollama API Error:', error)
      // Only fallback if API completely fails
      throw error
    }
  }

  parseAIResponse(aiResponse, userMessage, modelName) {
    // Extract key information from AI response
    const lines = aiResponse.split('\n')
    const title = lines.find(line => line.includes('##') || line.includes('**')) || `AI-Generated Legal Research: ${userMessage}`
    const summary = lines.slice(0, 3).join(' ').substring(0, 200) + '...'
    
    return {
      results: [
        {
          id: Date.now(),
          title: title.replace(/[#*]/g, '').trim(),
          relevance: 95,
          jurisdiction: 'Saudi Arabia',
          date: '2024',
          summary: summary,
          type: 'AI Analysis',
          fullText: aiResponse,
          aiAnalysis: `This is a real AI-generated response using ${modelName}. The analysis is based on current legal knowledge and best practices.`
        }
      ],
      aiSummary: `I've analyzed your query "${userMessage}" using ${modelName}. This is a real AI response providing comprehensive legal insights based on current legal knowledge and best practices.`
    }
  }



  async generateDocumentAnalysis(documentText, provider = 'openai') {
    try {
      // Use direct AI model call for document analysis
      return this.callAIModel(documentText, provider, 'document_analysis')
    } catch (error) {
      console.error('AI Document Analysis Error:', error)
      throw error
    }
  }

  async generateChatResponse(message, context = '', provider = 'openai') {
    try {
      const response = await api.post('/ai/chat', {
        message,
        context,
        provider
      })
      return response.data
    } catch (error) {
      console.error('AI Chat Error:', error)
      // Fallback to direct AI model call
      return this.callAIModel(message, provider, 'chat')
    }
  }

  // These functions are now replaced by real AI model calls
  // Only kept for backward compatibility during transition

  getMockDocumentAnalysis(documentText) {
    return {
      summary: 'AI analysis of the document reveals key legal concepts and implications.',
      keyPoints: [
        'Important legal precedents identified',
        'Contractual obligations analyzed',
        'Potential legal risks highlighted'
      ],
      recommendations: [
        'Review specific clauses carefully',
        'Consider additional legal consultation',
        'Document all relevant communications'
      ]
    }
  }

  async addToKnowledgeBase(documentData) {
    try {
      const response = await api.post('/knowledge-base/add', {
        title: documentData.title,
        content: documentData.fullText,
        type: documentData.type,
        jurisdiction: documentData.jurisdiction,
        date: documentData.date,
        summary: documentData.summary,
        relevance: documentData.relevance
      })
      return response.data
    } catch (error) {
      console.error('Knowledge Base Error:', error)
      // Fallback to localStorage for demo purposes
      return this.addToLocalKnowledgeBase(documentData)
    }
  }

  async sendEmail(documentData, analysis) {
    try {
      const response = await api.post('/email/send', {
        to: 'user@example.com', // This would come from user settings
        subject: `Legal Analysis: ${documentData.title}`,
        content: `Document Analysis Report\n\nTitle: ${documentData.title}\nType: ${documentData.type}\nJurisdiction: ${documentData.jurisdiction}\n\nAnalysis:\n${analysis}\n\nDocument Content:\n${documentData.fullText}`,
        attachments: []
      })
      return response.data
    } catch (error) {
      console.error('Email Error:', error)
      return { success: false, message: 'Email service temporarily unavailable' }
    }
  }

  addToLocalKnowledgeBase(documentData) {
    try {
      const existingKB = JSON.parse(localStorage.getItem('knowledgeBase') || '[]')
      const newEntry = {
        id: Date.now(),
        title: documentData.title,
        content: documentData.fullText,
        type: documentData.type,
        jurisdiction: documentData.jurisdiction,
        date: documentData.date,
        summary: documentData.summary,
        relevance: documentData.relevance,
        addedAt: new Date().toISOString()
      }
      existingKB.push(newEntry)
      localStorage.setItem('knowledgeBase', JSON.stringify(existingKB))
      return { success: true, message: 'Added to local knowledge base', id: newEntry.id }
    } catch (error) {
      console.error('Local Knowledge Base Error:', error)
      return { success: false, message: 'Failed to add to knowledge base' }
    }
  }

  getMockChatResponse(message, context) {
    const messageLower = message.toLowerCase()
    
    if (messageLower.includes('knowledge base') || messageLower.includes('add to')) {
      return {
        response: 'I\'ve added this document to your knowledge base. It\'s now searchable and can be referenced in future legal research.',
        actions: ['added_to_knowledge_base']
      }
    }
    
    if (messageLower.includes('email') || messageLower.includes('send')) {
      return {
        response: 'I\'ve prepared an email with the document analysis. The email includes key findings, legal implications, and recommendations. Would you like me to send it now?',
        actions: ['email_prepared']
      }
    }
    
    if (messageLower.includes('analyze') || messageLower.includes('analysis')) {
      return {
        response: 'I\'ve analyzed this document and identified key legal concepts, potential risks, and important precedents. The analysis includes recommendations for further action.',
        actions: ['analysis_completed']
      }
    }
    
    return {
      response: 'I understand your request. I can help you analyze this document, add it to your knowledge base, send it via email, or provide specific legal insights. What specific action would you like me to take?',
      actions: []
    }
  }
}

export const aiService = new AIService()
