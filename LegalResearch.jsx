import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, BookOpen, Download, Star, Clock } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

const LegalResearch = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  const searchResults = [
    {
      id: 1,
      title: 'Smith v. Jones',
      relevance: 85,
      jurisdiction: 'Federal Court',
      date: '2023',
      summary: 'Landmark case regarding contract interpretation and breach of contract remedies...',
      type: 'Case Law'
    },
    {
      id: 2,
      title: 'Brown v. Williams',
      relevance: 78,
      jurisdiction: 'State Court',
      date: '2022',
      summary: 'Important precedent for employment law and wrongful termination claims...',
      type: 'Case Law'
    },
    {
      id: 3,
      title: 'Doe v. Roe',
      relevance: 76,
      jurisdiction: 'Appeals Court',
      date: '2024',
      summary: 'Recent decision on privacy rights and data protection in commercial contexts...',
      type: 'Case Law'
    }
  ]

  const aiSuggestions = [
    'Show me recent cases on breach of contract',
    'Find employment law precedents from 2023',
    'Search for intellectual property disputes',
    'Recent privacy law developments'
  ]

  const handleSearch = async (query) => {
    setIsSearching(true)
    setSearchQuery(query)
    
    // Simulate search
    setTimeout(() => {
      setIsSearching(false)
    }, 1500)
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
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{result.summary}</p>
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="outline">
                        <BookOpen className="w-4 h-4 mr-1" />
                        Read Full Text
                      </Button>
                      <Button size="sm" variant="outline">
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
                <Button size="sm" variant="outline" className="w-full">
                  <Download className="w-4 h-4 mr-1" />
                  Export Results
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

export default LegalResearch
