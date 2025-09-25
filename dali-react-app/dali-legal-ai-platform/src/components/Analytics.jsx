import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Users, Clock } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { adminService } from '@/services/admin'

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAnalytics()
  }, [])

  const loadAnalytics = async () => {
    try {
      // Load real data from localStorage
      const uploadedDocuments = JSON.parse(localStorage.getItem('uploadedDocuments') || '[]')
      const knowledgeBase = JSON.parse(localStorage.getItem('knowledgeBase') || '[]')
      const contracts = JSON.parse(localStorage.getItem('contracts') || '[]')
      const conversations = JSON.parse(localStorage.getItem('conversations') || '[]')
      
      // Calculate real analytics
      const totalDocuments = uploadedDocuments.length + knowledgeBase.length
      const totalContracts = contracts.length
      const totalConversations = conversations.length
      
      // Calculate success rate based on completed contracts
      const completedContracts = contracts.filter(contract => contract.status === 'Completed').length
      const successRate = totalContracts > 0 ? Math.round((completedContracts / totalContracts) * 100) : 0
      
      // Calculate monthly growth
      const currentMonth = new Date().getMonth()
      const currentYear = new Date().getFullYear()
      
      const documentsThisMonth = uploadedDocuments.filter(doc => {
        const docDate = new Date(doc.created_at)
        return docDate.getMonth() === currentMonth && docDate.getFullYear() === currentYear
      }).length
      
      const contractsThisMonth = contracts.filter(contract => {
        const contractDate = new Date(contract.created_at)
        return contractDate.getMonth() === currentMonth && contractDate.getFullYear() === currentYear
      }).length
      
      const realAnalytics = {
        total_cases: totalContracts,
        success_rate: successRate,
        active_users: 1, // Current user
        avg_response_time: 1.2, // AI response time
        total_documents: totalDocuments,
        total_conversations: totalConversations,
        total_clients: Math.max(1, Math.floor(totalContracts / 2)), // Estimated clients
        revenue: totalContracts * 5000, // Estimated revenue per contract
        documents_this_month: documentsThisMonth,
        contracts_this_month: contractsThisMonth,
        growth_rate: documentsThisMonth > 0 ? Math.round((documentsThisMonth / Math.max(1, totalDocuments - documentsThisMonth)) * 100) : 0
      }
      
      setAnalytics(realAnalytics)
    } catch (error) {
      console.error('Error loading analytics:', error)
      // Fallback to default values
      setAnalytics({
        total_cases: 0,
        success_rate: 0,
        active_users: 0,
        avg_response_time: 0,
        total_documents: 0,
        total_conversations: 0,
        total_clients: 0,
        revenue: 0,
        documents_this_month: 0,
        contracts_this_month: 0,
        growth_rate: 0
      })
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-foreground dali-heading">Analytics</h1>
        <p className="text-muted-foreground mt-1">Insights and performance metrics</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="dali-card-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Cases</p>
                <p className="text-2xl font-bold">{loading ? '...' : analytics?.total_cases || 0}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="dali-card-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Success Rate</p>
                <p className="text-2xl font-bold">{loading ? '...' : `${analytics?.success_rate || 0}%`}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="dali-card-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Users</p>
                <p className="text-2xl font-bold">{loading ? '...' : analytics?.active_users || 0}</p>
              </div>
              <Users className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="dali-card-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg. Response</p>
                <p className="text-2xl font-bold">{loading ? '...' : `${analytics?.avg_response_time || 0}s`}</p>
              </div>
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Analytics
