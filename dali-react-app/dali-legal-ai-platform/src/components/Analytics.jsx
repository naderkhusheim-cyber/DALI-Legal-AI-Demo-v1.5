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
      // For now, use mock data - in production this would call the real API
      const mockAnalytics = {
        total_cases: 156,
        success_rate: 94,
        active_users: 24,
        avg_response_time: 2.3,
        total_documents: 1247,
        total_conversations: 89,
        total_clients: 45,
        revenue: 1250000
      }
      setAnalytics(mockAnalytics)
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
        revenue: 0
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
