import { useState } from 'react'
import { motion } from 'framer-motion'
import { Scale, Users, FileText, Gavel, Upload, MessageSquare, Send } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

const CourtSimulation = () => {
  const [currentPhase, setCurrentPhase] = useState('upload') // upload, opening, discussion, closing
  const [caseFile, setCaseFile] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      setCaseFile(file)
      setCurrentPhase('opening')
      // Simulate AI analysis
      setTimeout(() => {
        setMessages([
          {
            id: 1,
            sender: 'Judge AI',
            content: 'The court is now in session. I have reviewed the case file. Prosecutor, please present your opening statement.',
            timestamp: new Date(),
            type: 'judge'
          },
          {
            id: 2,
            sender: 'Prosecutor AI',
            content: 'Your Honor, the prosecution will demonstrate that the defendant violated the terms of the contract through clear evidence of breach and failure to perform as agreed.',
            timestamp: new Date(),
            type: 'prosecutor'
          }
        ])
      }, 2000)
    }
  }

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const userMessage = {
      id: messages.length + 1,
      sender: 'Defense Attorney (You)',
      content: newMessage,
      timestamp: new Date(),
      type: 'defense'
    }

    setMessages(prev => [...prev, userMessage])
    setNewMessage('')
    setIsProcessing(true)

    // Simulate AI responses
    setTimeout(() => {
      const responses = [
        {
          id: messages.length + 2,
          sender: 'Judge AI',
          content: 'I understand your point, counsel. However, the evidence suggests otherwise. Please provide more specific details.',
          timestamp: new Date(),
          type: 'judge'
        },
        {
          id: messages.length + 3,
          sender: 'Prosecutor AI',
          content: 'Your Honor, the defense is attempting to mislead the court. The contract clearly states the obligations that were not met.',
          timestamp: new Date(),
          type: 'prosecutor'
        }
      ]
      setMessages(prev => [...prev, ...responses])
      setIsProcessing(false)
    }, 2000)
  }
  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-foreground dali-heading">Court Simulation</h1>
        <p className="text-muted-foreground mt-1">Practice with realistic courtroom scenarios</p>
      </motion.div>

      {currentPhase === 'upload' ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <Card className="dali-card-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Gavel className="w-5 h-5 mr-2" />
                Court Simulation Setup
              </CardTitle>
              <CardDescription>Upload your case file to begin the court simulation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Upload Case File</h3>
                <p className="text-muted-foreground mb-4">Upload your case documents to start the simulation</p>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="case-upload"
                />
                <Button asChild>
                  <label htmlFor="case-upload" className="cursor-pointer">
                    Choose Case File
                  </label>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Court Session */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="lg:col-span-2"
          >
            <Card className="dali-card-shadow h-full">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Scale className="w-5 h-5 mr-2" />
                  Court Session
                </CardTitle>
                <CardDescription>Real-time court simulation with AI Judge and Prosecutor</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col h-full">
                <div className="flex-1 overflow-y-auto space-y-4 mb-4 max-h-96">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.type === 'defense' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] p-3 rounded-lg ${
                        msg.type === 'defense' 
                          ? 'bg-blue-600 text-white'
                          : msg.type === 'judge'
                          ? 'bg-yellow-100 text-yellow-800 border border-yellow-300'
                          : 'bg-red-100 text-red-800 border border-red-300'
                      }`}>
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge variant={msg.type === 'judge' ? 'default' : msg.type === 'prosecutor' ? 'destructive' : 'secondary'}>
                            {msg.sender}
                          </Badge>
                        </div>
                        <p className="text-sm">{msg.content}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  ))}
                  {isProcessing && (
                    <div className="flex justify-start">
                      <div className="bg-muted text-muted-foreground p-3 rounded-lg">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex space-x-2">
                  <Input
                    placeholder="Present your defense..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button onClick={handleSendMessage} disabled={!newMessage.trim() || isProcessing}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Case Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Card className="dali-card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Case Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {caseFile && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Uploaded File:</p>
                    <p className="text-sm text-muted-foreground">{caseFile.name}</p>
                    <p className="text-xs text-muted-foreground">
                      Size: {(caseFile.size / 1024 / 1024).toFixed(1)} MB
                    </p>
                  </div>
                )}
                
                <div className="space-y-2">
                  <p className="text-sm font-medium">Court Participants:</p>
                  <div className="space-y-1">
                    <Badge variant="default">Judge AI</Badge>
                    <Badge variant="destructive">Prosecutor AI</Badge>
                    <Badge variant="secondary">Defense Attorney (You)</Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium">Current Phase:</p>
                  <Badge variant="outline">{currentPhase.charAt(0).toUpperCase() + currentPhase.slice(1)}</Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default CourtSimulation
