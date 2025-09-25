import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Home, 
  Search, 
  FileText, 
  Scale, 
  Database, 
  BarChart3, 
  MessageSquare, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Brain,
  PenTool,
  BookOpen,
  LogOut
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

const Sidebar = ({ collapsed, onToggle, currentPage, onPageChange, user, onLogout }) => {
  const location = useLocation()

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/' },
    { id: 'research', label: 'Legal Research', icon: Search, path: '/research' },
    { id: 'documents', label: 'Document Analysis', icon: FileText, path: '/documents' },
    { id: 'contracts', label: 'Contract Lifecycle', icon: PenTool, path: '/contracts' },
    { id: 'court', label: 'Court Simulation', icon: Scale, path: '/court' },
    { id: 'database', label: 'Database Intelligence', icon: Database, path: '/database' },
    { id: 'knowledge-base', label: 'Knowledge Base', icon: BookOpen, path: '/knowledge-base' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, path: '/analytics' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' }
  ]

  const isActive = (path) => location.pathname === path

  const sidebarVariants = {
    expanded: { width: '16rem' },
    collapsed: { width: '4rem' }
  }

  const NavItem = ({ item }) => {
    const active = isActive(item.path)
    const Icon = item.icon

    const content = (
      <Link
        to={item.path}
        onClick={() => onPageChange(item.id)}
        className={`
          flex items-center w-full px-3 py-3 rounded-lg transition-all duration-200 group
          ${active 
            ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-md' 
            : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
          }
        `}
      >
        <Icon 
          className={`
            w-5 h-5 transition-all duration-200
            ${active ? 'text-sidebar-primary-foreground' : 'text-sidebar-foreground group-hover:text-sidebar-accent-foreground'}
            ${collapsed ? 'mx-auto' : 'mr-3'}
          `} 
        />
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="font-medium text-sm"
          >
            {item.label}
          </motion.span>
        )}
      </Link>
    )

    if (collapsed) {
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              {content}
            </TooltipTrigger>
            <TooltipContent side="right" className="ml-2">
              <p>{item.label}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )
    }

    return content
  }

  return (
    <motion.div
      variants={sidebarVariants}
      animate={collapsed ? 'collapsed' : 'expanded'}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed left-0 top-0 h-full bg-sidebar border-r border-sidebar-border z-50 flex flex-col"
    >
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="flex items-center space-x-3"
            >
              <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-sidebar-primary-foreground dali-brain-icon" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-sidebar-foreground dali-heading">DALI</h1>
                <p className="text-xs text-sidebar-foreground/70">Legal AI Platform</p>
              </div>
            </motion.div>
          )}
          
          {collapsed && (
            <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center mx-auto">
              <Brain className="w-5 h-5 text-sidebar-primary-foreground dali-brain-icon" />
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => (
          <NavItem key={item.id} item={item} />
        ))}
      </nav>

      {/* Toggle Button */}
      <div className="p-4 border-t border-sidebar-border">
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className={`
            w-full flex items-center justify-center text-sidebar-foreground hover:bg-sidebar-accent
            ${collapsed ? 'px-2' : 'px-3'}
          `}
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4 mr-2" />
              <span className="text-sm">Collapse</span>
            </>
          )}
        </Button>
      </div>

      {/* User Profile Section */}
      {!collapsed && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
          className="p-4 border-t border-sidebar-border"
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-sidebar-primary rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-sidebar-primary-foreground">
                {user ? `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}` : 'AD'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                {user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username : 'Admin User'}
              </p>
              <p className="text-xs text-sidebar-foreground/70 truncate">
                {user?.role || 'Administrator'}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onLogout}
              className="text-sidebar-foreground/70 hover:text-sidebar-foreground"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default Sidebar
