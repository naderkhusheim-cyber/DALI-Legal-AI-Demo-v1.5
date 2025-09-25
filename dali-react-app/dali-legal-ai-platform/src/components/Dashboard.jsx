import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  FileText, 
  Scale, 
  Search, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  Plus,
  Upload,
  MessageSquare,
  BarChart3,
  Users,
  Calendar
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { adminService } from '../services/admin'
import { documentService } from '../services/documents'

const Dashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [analytics, setAnalytics] = useState(null)
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      
      // Load real data from localStorage
      const uploadedDocuments = JSON.parse(localStorage.getItem('uploadedDocuments') || '[]')
      const knowledgeBase = JSON.parse(localStorage.getItem('knowledgeBase') || '[]')
      const contracts = JSON.parse(localStorage.getItem('contracts') || '[]')
      const conversations = JSON.parse(localStorage.getItem('conversations') || '[]')
      
      // Calculate real analytics
      const realAnalytics = {
        total_documents: uploadedDocuments.length + knowledgeBase.length,
        total_contracts: contracts.length,
        total_conversations: conversations.length,
        documents_this_month: uploadedDocuments.filter(doc => {
          const docDate = new Date(doc.created_at)
          const now = new Date()
          return docDate.getMonth() === now.getMonth() && docDate.getFullYear() === now.getFullYear()
        }).length,
        contracts_this_month: contracts.filter(contract => {
          const contractDate = new Date(contract.created_at)
          const now = new Date()
          return contractDate.getMonth() === now.getMonth() && contractDate.getFullYear() === now.getFullYear()
        }).length,
        active_cases: contracts.filter(contract => contract.status === 'Active').length,
        completed_tasks: contracts.filter(contract => contract.status === 'Completed').length
      }
      
      setAnalytics(realAnalytics)
      setDocuments([...uploadedDocuments, ...knowledgeBase])
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const metrics = [
    {
      title: 'Total Documents',
      value: analytics?.total_documents || '0',
      change: `${analytics?.documents_this_month || 0} this month`,
      icon: FileText,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Active Contracts',
      value: analytics?.total_contracts || '0',
      change: `${analytics?.contracts_this_month || 0} this month`,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Active Cases',
      value: analytics?.active_cases || '0',
      change: `${analytics?.completed_tasks || 0} completed`,
      icon: Scale,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Conversations',
      value: analytics?.total_conversations || '0',
      change: 'AI-powered',
      icon: MessageSquare,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'System Health',
      value: '100%',
      change: 'All systems operational',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ]

  const recentActivity = [
    {
      id: 1,
      action: 'You added a new case',
      time: 'Today',
      icon: Plus,
      color: 'text-green-600'
    },
    {
      id: 2,
      action: 'Contract "NDA with Acme Inc." is pending review',
      time: '2 days ago',
      icon: FileText,
      color: 'text-blue-600'
    },
    {
      id: 3,
      action: 'Research query submitted',
      time: '2 days ago',
      icon: Search,
      color: 'text-purple-600'
    },
    {
      id: 4,
      action: 'Case "Smith v. Jones" marked as closed',
      time: '3 days ago',
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      id: 5,
      action: 'Document analysis completed for "Contract_v2.pdf"',
      time: '4 days ago',
      icon: FileText,
      color: 'text-orange-600'
    }
  ]

  const quickActions = [
    {
      title: 'New Case',
      description: 'Create a new legal case',
      icon: Plus,
      color: 'bg-blue-600 hover:bg-blue-700',
      action: () => console.log('New Case')
    },
    {
      title: 'Upload Document',
      description: 'Analyze a legal document',
      icon: Upload,
      color: 'bg-green-600 hover:bg-green-700',
      action: () => console.log('Upload Document')
    },
    {
      title: 'New Query',
      description: 'Start legal research',
      icon: Search,
      color: 'bg-purple-600 hover:bg-purple-700',
      action: () => console.log('New Query')
    },
    {
      title: 'View Reports',
      description: 'Access analytics dashboard',
      icon: BarChart3,
      color: 'bg-orange-600 hover:bg-orange-700',
      action: () => console.log('View Reports')
    }
  ]

  const upcomingDeadlines = [
    {
      id: 1,
      title: 'Contract Review - ABC Corp',
      date: 'Tomorrow',
      priority: 'high',
      type: 'Contract'
    },
    {
      id: 2,
      title: 'Court Hearing - Smith v. Jones',
      date: 'Dec 28, 2024',
      priority: 'high',
      type: 'Court'
    },
    {
      id: 3,
      title: 'Document Submission - XYZ Case',
      date: 'Dec 30, 2024',
      priority: 'medium',
      type: 'Document'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground dali-heading">Welcome back, Jane</h1>
          <p className="text-muted-foreground mt-1">
            {currentTime.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
        <div className="flex items-center space-x-2 mt-4 sm:mt-0">
          <Badge variant="outline" className="text-green-600 border-green-200">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            All systems operational
          </Badge>
        </div>
      </motion.div>

      {/* Metrics Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <motion.div key={index} variants={itemVariants}>
              <Card className="dali-card-shadow dali-hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                      <p className="text-2xl font-bold text-foreground mt-2">{metric.value}</p>
                      <p className="text-xs text-muted-foreground mt-1">{metric.change}</p>
                    </div>
                    <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                      <Icon className={`w-6 h-6 ${metric.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card className="dali-card-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                Recent Activity
              </CardTitle>
              <CardDescription>Your latest actions and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => {
                  const Icon = activity.icon
                  return (
                    <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className={`p-2 rounded-full bg-muted ${activity.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
        >
          <Card className="dali-card-shadow">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks and shortcuts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((action, index) => {
                  const Icon = action.icon
                  return (
                    <Button
                      key={index}
                      variant="outline"
                      className={`h-auto p-4 flex flex-col items-center space-y-2 hover:scale-105 transition-transform ${action.color} text-white border-0`}
                      onClick={action.action}
                    >
                      <Icon className="w-6 h-6" />
                      <div className="text-center">
                        <p className="text-sm font-medium">{action.title}</p>
                      </div>
                    </Button>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Upcoming Deadlines */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.4 }}
      >
        <Card className="dali-card-shadow">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              Upcoming Deadlines
            </CardTitle>
            <CardDescription>Important dates and milestones</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingDeadlines.map((deadline) => (
                <div key={deadline.id} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      deadline.priority === 'high' ? 'bg-red-500' : 
                      deadline.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}></div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{deadline.title}</p>
                      <p className="text-xs text-muted-foreground">{deadline.type}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {deadline.date}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

export default Dashboard
