import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Brain, 
  FileText, 
  Search, 
  MessageSquare, 
  BarChart3, 
  Scale, 
  Database, 
  Globe, 
  Shield, 
  Zap,
  ChevronRight,
  Star,
  Users,
  Clock,
  CheckCircle
} from 'lucide-react'

const Home = () => {
  const features = [
    {
      id: 'research',
      icon: Search,
      title: 'Legal Research',
      description: 'AI-powered legal research with natural language queries',
      color: 'bg-blue-500',
      path: '/research'
    },
    {
      id: 'documents',
      icon: FileText,
      title: 'Document Analysis',
      description: 'Comprehensive document analysis and insights',
      color: 'bg-green-500',
      path: '/documents'
    },
    {
      id: 'court',
      icon: Scale,
      title: 'Court Simulation',
      description: 'Practice with realistic courtroom scenarios',
      color: 'bg-purple-500',
      path: '/court'
    },
    {
