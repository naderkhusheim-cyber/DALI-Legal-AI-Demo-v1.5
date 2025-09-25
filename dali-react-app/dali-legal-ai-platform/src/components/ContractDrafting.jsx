import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, FileText, Send, Mic, Paperclip, Save, Download, Share } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

const ContractDrafting = () => {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: 'Hello! I\'m ready to help you draft a contract. What type of contract would you like to create?',
      timestamp: new Date()
    }
  ])
  const [contractType, setContractType] = useState('employment')
  const [contractData, setContractData] = useState({
    companyName: '',
    employeeName: '',
    position: '',
    salary: '',
    startDate: '',
    duration: ''
  })
  const [isGenerating, setIsGenerating] = useState(false)

  const contractTemplates = {
    employment: {
      title: 'EMPLOYMENT CONTRACT',
      content: `This Employment Contract ("Contract") is made and entered into as of ${contractData.startDate || '[Date]'}, by and between ${contractData.companyName || '[Company Name]'}, a corporation, and ${contractData.employeeName || '[Employee Name]'} ("Employee").

1. EMPLOYMENT
   1.1 Position: Employee shall be employed as ${contractData.position || '[Position]'}.
   1.2 Start Date: ${contractData.startDate || '[Start Date]'}
   1.3 Duration: ${contractData.duration || '[Duration]'}

2. COMPENSATION
   2.1 Salary: Employee shall receive a salary of ${contractData.salary || '[Salary]'} per year.
   2.2 Payment: Salary shall be paid in accordance with company policy.

3. DUTIES AND RESPONSIBILITIES
   3.1 Employee agrees to perform all duties assigned by the Company.
   3.2 Employee shall devote full-time efforts to their duties.

4. TERMINATION
   4.1 Either party may terminate this agreement with 30 days written notice.

EMPLOYER                    EMPLOYEE
_________________          _________________
${contractData.companyName || '[Company Name]'}    ${contractData.employeeName || '[Employee Name]'}

Date: _______________      Date: _______________`
    },
    service: {
      title: 'SERVICE AGREEMENT',
      content: `This Service Agreement ("Agreement") is made and entered into as of ${contractData.startDate || '[Date]'}, between ${contractData.companyName || '[Company Name]'} ("Client") and ${contractData.employeeName || '[Service Provider]'} ("Provider").

1. SERVICES
   1.1 Provider agrees to provide ${contractData.position || '[Services]'} to Client.
   1.2 Services shall be performed in accordance with industry standards.

2. COMPENSATION
   2.1 Client shall pay Provider ${contractData.salary || '[Amount]'} for services rendered.
   2.2 Payment terms: Net 30 days.

3. TERM
   3.1 This agreement shall commence on ${contractData.startDate || '[Start Date]'}.
   3.2 Duration: ${contractData.duration || '[Duration]'}

CLIENT                      PROVIDER
_________________          _________________
${contractData.companyName || '[Client Name]'}    ${contractData.employeeName || '[Provider Name]'}

Date: _______________      Date: _______________`
    },
    nda: {
      title: 'NON-DISCLOSURE AGREEMENT',
      content: `This Non-Disclosure Agreement ("Agreement") is made and entered into as of ${contractData.startDate || '[Date]'}, between ${contractData.companyName || '[Company Name]'} ("Disclosing Party") and ${contractData.employeeName || '[Receiving Party]'} ("Receiving Party").

1. CONFIDENTIAL INFORMATION
   1.1 Receiving Party agrees to maintain confidentiality of all information disclosed.
   1.2 Confidential information includes but is not limited to business plans, financial data, and proprietary information.

2. OBLIGATIONS
   2.1 Receiving Party shall not disclose confidential information to third parties.
   2.2 Receiving Party shall use confidential information solely for business purposes.

3. TERM
   3.1 This agreement shall remain in effect for ${contractData.duration || '[Duration]'}.
   3.2 Confidentiality obligations survive termination of this agreement.

DISCLOSING PARTY            RECEIVING PARTY
_________________          _________________
${contractData.companyName || '[Company Name]'}    ${contractData.employeeName || '[Receiving Party]'}

Date: _______________      Date: _______________`
    }
  }

  const getContractContent = () => {
    return contractTemplates[contractType]?.content || contractTemplates.employment.content
  }

  const handleSendMessage = () => {
    if (!message.trim()) return
    
    const newMessage = {
      id: messages.length + 1,
      type: 'user',
      content: message,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, newMessage])
    setMessage('')
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        type: 'ai',
        content: 'I\'ve updated the contract based on your request. The changes are reflected in the document preview.',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiResponse])
    }, 1500)
  }

  const handleSaveContract = () => {
    setIsGenerating(true)
    setTimeout(() => {
      alert('Contract saved successfully!')
      setIsGenerating(false)
    }, 1000)
  }

  const handleExportContract = () => {
    setIsGenerating(true)
    setTimeout(() => {
      const contractText = getContractContent()
      const blob = new Blob([contractText], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${contractTemplates[contractType]?.title || 'Contract'}.txt`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      setIsGenerating(false)
    }, 1000)
  }

  const handleShareContract = () => {
    setIsGenerating(true)
    setTimeout(() => {
      if (navigator.share) {
        navigator.share({
          title: contractTemplates[contractType]?.title || 'Contract',
          text: getContractContent(),
        })
      } else {
        alert('Contract shared successfully! (Copy link feature coming soon)')
      }
      setIsGenerating(false)
    }, 1000)
  }

  return (
    <div className="p-6 bg-background min-h-full">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-foreground dali-heading">AI-Assisted Contract Drafting</h1>
        <p className="text-muted-foreground mt-1">Create contracts with real-time AI assistance</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-200px)]">
        {/* AI Chat Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <Card className="h-full flex flex-col dali-card-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center">
                <MessageSquare className="w-5 h-5 mr-2" />
                AI Assistant
              </CardTitle>
              <CardDescription>Chat with AI to draft and modify your contract</CardDescription>
            </CardHeader>
            
            <CardContent className="flex-1 flex flex-col min-h-0">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-lg ${
                      msg.type === 'user' 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      <p className="text-sm">{msg.content}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="flex space-x-2">
                <div className="flex-1 relative">
                  <Input
                    placeholder="Type a message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="pr-20"
                  />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 flex space-x-1">
                    <Button variant="ghost" size="sm" className="w-6 h-6 p-0">
                      <Paperclip className="w-3 h-3" />
                    </Button>
                    <Button variant="ghost" size="sm" className="w-6 h-6 p-0">
                      <Mic className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                <Button onClick={handleSendMessage} disabled={!message.trim()} size="sm" className="px-3">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contract Preview Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Card className="h-full flex flex-col dali-card-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  <div>
                    <CardTitle>Contract Preview</CardTitle>
                    <CardDescription>Live document preview</CardDescription>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" onClick={handleSaveContract} disabled={isGenerating}>
                    <Save className="w-4 h-4 mr-1" />
                    {isGenerating ? 'Saving...' : 'Save'}
                  </Button>
                  <Button size="sm" variant="outline" onClick={handleExportContract} disabled={isGenerating}>
                    <Download className="w-4 h-4 mr-1" />
                    {isGenerating ? 'Exporting...' : 'Export'}
                  </Button>
                  <Button size="sm" variant="outline" onClick={handleShareContract} disabled={isGenerating}>
                    <Share className="w-4 h-4 mr-1" />
                    {isGenerating ? 'Sharing...' : 'Share'}
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="flex-1 overflow-y-auto">
              <div className="bg-white p-6 rounded-lg border border-border min-h-full">
                {/* Contract Type Selection */}
                <div className="mb-4">
                  <label className="text-sm font-medium mb-2 block">Contract Type:</label>
                  <div className="flex space-x-2">
                    <Button 
                      size="sm" 
                      variant={contractType === 'employment' ? 'default' : 'outline'}
                      onClick={() => setContractType('employment')}
                    >
                      Employment
                    </Button>
                    <Button 
                      size="sm" 
                      variant={contractType === 'service' ? 'default' : 'outline'}
                      onClick={() => setContractType('service')}
                    >
                      Service
                    </Button>
                    <Button 
                      size="sm" 
                      variant={contractType === 'nda' ? 'default' : 'outline'}
                      onClick={() => setContractType('nda')}
                    >
                      NDA
                    </Button>
                  </div>
                </div>

                {/* Contract Data Form */}
                <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                  <h4 className="text-sm font-medium mb-3">Contract Details:</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <Input 
                      placeholder="Company Name" 
                      value={contractData.companyName}
                      onChange={(e) => setContractData(prev => ({ ...prev, companyName: e.target.value }))}
                    />
                    <Input 
                      placeholder="Employee/Party Name" 
                      value={contractData.employeeName}
                      onChange={(e) => setContractData(prev => ({ ...prev, employeeName: e.target.value }))}
                    />
                    <Input 
                      placeholder="Position/Services" 
                      value={contractData.position}
                      onChange={(e) => setContractData(prev => ({ ...prev, position: e.target.value }))}
                    />
                    <Input 
                      placeholder="Salary/Amount" 
                      value={contractData.salary}
                      onChange={(e) => setContractData(prev => ({ ...prev, salary: e.target.value }))}
                    />
                    <Input 
                      placeholder="Start Date" 
                      value={contractData.startDate}
                      onChange={(e) => setContractData(prev => ({ ...prev, startDate: e.target.value }))}
                    />
                    <Input 
                      placeholder="Duration" 
                      value={contractData.duration}
                      onChange={(e) => setContractData(prev => ({ ...prev, duration: e.target.value }))}
                    />
                  </div>
                </div>

                {/* Document Header */}
                <div className="text-center mb-6 pb-4 border-b border-gray-200">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                    <span className="text-xs text-gray-500">LOGO</span>
                  </div>
                  <Badge variant="outline" className="mb-2">{contractTemplates[contractType]?.title || 'Contract'}</Badge>
                  <p className="text-sm text-gray-600">Effective Date: {contractData.startDate || '___________'}</p>
                </div>

                {/* Contract Content */}
                <div className="prose prose-sm max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-800">
                    {getContractContent()}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

export default ContractDrafting
