import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, FileText, Eye, Download, Share, BarChart3 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

const DocumentAnalysis = () => {
  const [dragActive, setDragActive] = useState(false)

  const documents = [
    { id: 1, name: 'Contract.pdf', status: 'Analyzed', size: '2.1 MB', insights: 15 },
    { id: 2, name: 'Invoice.pdf', status: 'Analyzed', size: '1.8 MB', insights: 8 },
    { id: 3, name: 'Report.pdf', status: 'Uploaded', size: '3.2 MB', insights: 0 }
  ]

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
    // Handle file drop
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
                <Button>Choose Files</Button>
                <p className="text-xs text-muted-foreground mt-4">
                  Supports PDF, DOC, DOCX files up to 10MB
                </p>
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
                      {doc.status === 'Analyzed' && (
                        <div className="flex space-x-1">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Share className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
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
    </div>
  )
}

export default DocumentAnalysis
