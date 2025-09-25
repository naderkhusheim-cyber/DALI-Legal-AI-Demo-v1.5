import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, FileText, Eye, Download, Share, BarChart3, X, Plus, BookOpen } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { documentService } from '@/services/documents'
import { aiService } from '@/services/aiService'
import { useAIProvider } from '@/contexts/AIProviderContext'

const DocumentAnalysis = () => {
  const { aiProvider } = useAIProvider()
  const [dragActive, setDragActive] = useState(false)
  const [documents, setDocuments] = useState([])
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [error, setError] = useState('')
  const [selectedDocument, setSelectedDocument] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)

  useEffect(() => {
    loadDocuments()
  }, [])

  const loadDocuments = async () => {
    try {
      // Load documents from localStorage
      const uploadedDocuments = JSON.parse(localStorage.getItem('uploadedDocuments') || '[]')
      setDocuments(uploadedDocuments)
    } catch (error) {
      console.error('Error loading documents:', error)
      setError('Failed to load documents')
    }
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const files = e.dataTransfer.files
    if (files && files.length > 0) {
      handleFileUpload(files[0])
    }
  }

  const handleFileUpload = async (file) => {
    if (!file) return
    
    setUploading(true)
    setUploadProgress(0)
    setError('')
    
    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return 90
          }
          return prev + 10
        })
      }, 200)
      
      // Simulate file upload
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Add the new document to the list
      const newDocument = {
        id: Date.now(),
        name: file.name,
        status: 'Uploaded',
        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
        insights: 0,
        file: file,
        created_at: new Date().toISOString().split('T')[0],
        type: file.name.split('.').pop().toUpperCase()
      }
      
      setDocuments(prev => [newDocument, ...prev])
      
      // Store in localStorage for Database Intelligence to access
      const existingUploads = JSON.parse(localStorage.getItem('uploadedDocuments') || '[]')
      existingUploads.push(newDocument)
      localStorage.setItem('uploadedDocuments', JSON.stringify(existingUploads))
      
      setUploadProgress(100)
      
    } catch (error) {
      console.error('Error uploading file:', error)
      setError('Failed to upload file')
      setUploading(false)
      setUploadProgress(0)
    }
  }

  const handleAnalyzeDocument = async (document) => {
    setAnalyzing(true)
    setSelectedDocument(document)
    setError('')
    setAnalysis(null) // Clear previous analysis
    
    try {
      // In a real application, this would extract text from the uploaded PDF/document
      // For now, we'll simulate document text extraction
      const documentText = `Document: ${document.name}
      
This is a legal document that requires comprehensive analysis. The document contains various legal terms, clauses, and provisions that need to be reviewed for compliance with Saudi Arabian law.

Please analyze this document thoroughly and provide detailed legal insights, compliance recommendations, and risk assessments based on the content and applicable Saudi Arabian legal framework.

Note: This is a simulated document text extraction. In a production environment, the actual document content would be extracted using OCR or document parsing libraries.`
      
      // Use AI service to analyze the document
      const aiResponse = await aiService.generateDocumentAnalysis(documentText, aiProvider)
      
      // Extract the analysis text from the AI response
      const analysisText = aiResponse.results?.[0]?.fullText || aiResponse.aiSummary || 'Analysis completed successfully.'
      setAnalysis(analysisText)
      
      // Update document status
      setDocuments(prev => prev.map(doc => 
        doc.id === document.id 
          ? { ...doc, status: 'Analyzed', insights: 15 }
          : doc
      ))
      
    } catch (error) {
      console.error('Analysis error:', error)
      setError(`Failed to analyze document: ${error.message}`)
      setAnalysis('Analysis failed. Please try again.')
    } finally {
      setAnalyzing(false)
    }
  }

  const handleAddToKnowledgeBase = async (document) => {
    try {
      // Add document to knowledge base
      const kbDocument = {
        id: document.id,
        title: document.name,
        summary: `Legal document: ${document.name}`,
        fullText: analysis || 'Document analysis pending',
        type: 'Legal Document',
        jurisdiction: 'Saudi Arabia',
        date: new Date().toISOString().split('T')[0],
        source: 'Document Analysis',
        analysis: analysis
      }
      
      // Add to localStorage (in real app, this would be API call)
      const existingKB = JSON.parse(localStorage.getItem('knowledgeBase') || '[]')
      existingKB.push(kbDocument)
      localStorage.setItem('knowledgeBase', JSON.stringify(existingKB))
      
      alert(`"${document.name}" has been added to your knowledge base!`)
      
    } catch (error) {
      console.error('Knowledge base error:', error)
      alert('Failed to add document to knowledge base')
    }
  }

  const closeAnalysis = () => {
    setSelectedDocument(null)
    setAnalysis(null)
  }

  const handleExportAnalysis = () => {
    if (!selectedDocument || !analysis) return

    const exportData = {
      documentName: selectedDocument.name,
      documentSize: selectedDocument.size,
      analysisDate: new Date().toISOString(),
      aiProvider: aiProvider === 'openai' ? 'OpenAI GPT-4' : 'Ollama Local LLM',
      analysis: analysis
    }

    // Create and download the file
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `analysis_${selectedDocument.name.replace(/\.[^/.]+$/, '')}_${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-foreground dali-heading">Document Analysis</h1>
        <p className="text-muted-foreground mt-1">Upload and analyze legal documents with AI</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="lg:col-span-2"
        >
          <Card className="dali-card-shadow">
            <CardContent className="p-8">
              <div
                className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                  dragActive ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Drop documents here</h3>
                <p className="text-muted-foreground mb-4">or click to browse</p>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                  className="hidden"
                  id="file-upload"
                />
                <Button asChild>
                  <label htmlFor="file-upload" className="cursor-pointer">
                    Choose Files
                  </label>
                </Button>
                <p className="text-xs text-muted-foreground mt-4">
                  Supports PDF, DOC, DOCX files up to 10MB
                </p>
                
                {/* Upload Progress */}
                {uploading && (
                  <div className="mt-4 w-full">
                    <Progress value={uploadProgress} className="w-full" />
                    <p className="text-sm text-muted-foreground mt-2">
                      Uploading... {uploadProgress}%
                    </p>
                  </div>
                )}
                
                {/* Error Message */}
                {error && (
                  <div className="mt-4 p-3 bg-red-100 border border-red-300 rounded-lg">
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Document List */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Documents</CardTitle>
              <CardDescription>Your uploaded documents and analysis status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-8 h-8 text-blue-600" />
                      <div>
                        <h4 className="font-medium">{doc.name}</h4>
                        <p className="text-sm text-muted-foreground">{doc.size}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge variant={doc.status === 'Analyzed' ? 'default' : 'secondary'}>
                        {doc.status}
                      </Badge>
                      <div className="flex space-x-1">
                        {doc.status === 'Uploaded' && (
                          <Button 
                            size="sm" 
                            variant="default"
                            onClick={() => handleAnalyzeDocument(doc)}
                            disabled={analyzing}
                          >
                            <BarChart3 className="w-4 h-4 mr-1" />
                            {analyzing && selectedDocument?.id === doc.id ? 'Analyzing...' : 'Analyze'}
                          </Button>
                        )}
                        {doc.status === 'Analyzed' && (
                          <>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleAnalyzeDocument(doc)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleAddToKnowledgeBase(doc)}
                            >
                              <BookOpen className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Download className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Share className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Analysis Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Key Findings</h4>
                  <p className="text-sm text-muted-foreground">
                    Select a document to view AI-generated insights and analysis.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">Document Health</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Completeness</span>
                      <span>85%</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Risk Assessment</h4>
                  <Badge variant="outline" className="text-green-600">Low Risk</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Analysis Popup Modal */}
      <AnimatePresence>
        {selectedDocument && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={closeAnalysis}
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
                  <h2 className="text-xl font-semibold">Document Analysis: {selectedDocument.name}</h2>
                  <p className="text-sm text-muted-foreground">
                    AI-powered legal document analysis
                  </p>
                </div>
                <Button variant="ghost" size="sm" onClick={closeAnalysis}>
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6">
                {analyzing ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                      <p className="text-muted-foreground">Analyzing document with AI...</p>
                    </div>
                  </div>
                ) : error ? (
                  <div className="text-center py-12">
                    <div className="text-red-500 mb-4">
                      <p className="font-medium">Analysis Error</p>
                      <p className="text-sm">{error}</p>
                    </div>
                    <Button onClick={() => handleAnalyzeDocument(selectedDocument)}>
                      Try Again
                    </Button>
                  </div>
                ) : analysis ? (
                  <div className="prose max-w-none">
                    <div className="whitespace-pre-wrap text-sm leading-relaxed">
                      {analysis}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No analysis available yet.</p>
                  </div>
                )}
              </div>

              {/* Footer */}
              {analysis && (
                <div className="border-t p-6">
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-muted-foreground">
                      Analysis powered by {aiProvider === 'openai' ? 'OpenAI GPT-4' : 'Ollama Local LLM'}
                    </div>
                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        onClick={() => handleAddToKnowledgeBase(selectedDocument)}
                      >
                        <BookOpen className="w-4 h-4 mr-2" />
                        Add to Knowledge Base
                      </Button>
                      <Button variant="outline" onClick={handleExportAnalysis}>
                        <Download className="w-4 h-4 mr-2" />
                        Export Analysis
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default DocumentAnalysis
