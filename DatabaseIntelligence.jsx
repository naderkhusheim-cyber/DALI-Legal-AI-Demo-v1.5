import { motion } from 'framer-motion'
import { Database, Search, BarChart3 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const DatabaseIntelligence = () => {
  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-foreground dali-heading">Database Intelligence</h1>
        <p className="text-muted-foreground mt-1">Natural language to SQL conversion and data analysis</p>
      </motion.div>

      <Card className="dali-card-shadow">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Database className="w-5 h-5 mr-2" />
            Query Builder
          </CardTitle>
          <CardDescription>Ask questions in natural language</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <Input placeholder="Ask a question about your data..." className="flex-1" />
            <Button>
              <Search className="w-4 h-4 mr-2" />
              Query
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default DatabaseIntelligence
