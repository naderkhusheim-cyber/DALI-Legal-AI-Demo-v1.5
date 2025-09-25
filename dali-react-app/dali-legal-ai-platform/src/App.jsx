import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import './App.css'

// Components
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import LegalResearch from './components/LegalResearch'
import DocumentAnalysis from './components/DocumentAnalysis'
import ContractDrafting from './components/ContractDrafting'
import CourtSimulation from './components/CourtSimulation'
import DatabaseIntelligence from './components/DatabaseIntelligence'
import Analytics from './components/Analytics'
import Chat from './components/Chat'
import Settings from './components/Settings'
import Login from './components/Login'
import AIChat from './components/AIChat'
import UserChat from './components/UserChat'
import KnowledgeBase from './components/KnowledgeBase'

// Context
import { AIProviderProvider } from './contexts/AIProviderContext'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false) // Start with login flow
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [currentUser, setCurrentUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Check for stored authentication on app load
  useEffect(() => {
    const checkAuthStatus = () => {
      try {
        const storedAuthToken = localStorage.getItem('authToken')
        const storedUserData = localStorage.getItem('userData')
        
        if (storedAuthToken && storedUserData) {
          const userData = JSON.parse(storedUserData)
          setCurrentUser(userData)
          setIsAuthenticated(true)
        }
      } catch (error) {
        console.error('Error checking auth status:', error)
        // Clear corrupted data
        localStorage.removeItem('authToken')
        localStorage.removeItem('userData')
      } finally {
        setIsLoading(false)
      }
    }

    checkAuthStatus()
  }, [])

  const handleLogin = (userData) => {
    setCurrentUser(userData)
    setIsAuthenticated(true)
    // Store authentication data
    localStorage.setItem('authToken', 'mock-token-' + Date.now())
    localStorage.setItem('userData', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setCurrentUser(null)
    setCurrentPage('dashboard')
    // Clear any stored data
    localStorage.removeItem('authToken')
    localStorage.removeItem('userData')
  }

  // Animation variants for page transitions
  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    in: { opacity: 1, x: 0 },
    out: { opacity: 0, x: -20 }
  }

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.3
  }

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <AIProviderProvider>
      <Router>
        <div className="flex h-screen bg-background">
        {/* Sidebar */}
        <Sidebar 
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          user={currentUser}
          onLogout={handleLogout}
        />

        {/* Main Content */}
        <div className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarCollapsed ? 'ml-16' : 'ml-64'
        }`}>
          <main className="flex-1 overflow-y-auto">
            <AnimatePresence mode="wait">
              <Routes>
                <Route 
                  path="/" 
                  element={
                    <motion.div
                      key="dashboard"
                      initial="initial"
                      animate="in"
                      exit="out"
                      variants={pageVariants}
                      transition={pageTransition}
                      className="h-full"
                    >
                      <Dashboard />
                    </motion.div>
                  } 
                />
                <Route 
                  path="/research" 
                  element={
                    <motion.div
                      key="research"
                      initial="initial"
                      animate="in"
                      exit="out"
                      variants={pageVariants}
                      transition={pageTransition}
                      className="h-full"
                    >
                      <LegalResearch />
                    </motion.div>
                  } 
                />
                <Route 
                  path="/documents" 
                  element={
                    <motion.div
                      key="documents"
                      initial="initial"
                      animate="in"
                      exit="out"
                      variants={pageVariants}
                      transition={pageTransition}
                      className="h-full"
                    >
                      <DocumentAnalysis />
                    </motion.div>
                  } 
                />
                <Route 
                  path="/contracts" 
                  element={
                    <motion.div
                      key="contracts"
                      initial="initial"
                      animate="in"
                      exit="out"
                      variants={pageVariants}
                      transition={pageTransition}
                      className="h-full"
                    >
                      <ContractDrafting />
                    </motion.div>
                  } 
                />
                <Route 
                  path="/court" 
                  element={
                    <motion.div
                      key="court"
                      initial="initial"
                      animate="in"
                      exit="out"
                      variants={pageVariants}
                      transition={pageTransition}
                      className="h-full"
                    >
                      <CourtSimulation />
                    </motion.div>
                  } 
                />
                <Route 
                  path="/database" 
                  element={
                    <motion.div
                      key="database"
                      initial="initial"
                      animate="in"
                      exit="out"
                      variants={pageVariants}
                      transition={pageTransition}
                      className="h-full"
                    >
                      <DatabaseIntelligence />
                    </motion.div>
                  } 
                />
                        <Route
                          path="/analytics"
                          element={
                            <motion.div
                              key="analytics"
                              initial="initial"
                              animate="in"
                              exit="out"
                              variants={pageVariants}
                              transition={pageTransition}
                              className="h-full"
                            >
                              <Analytics />
                            </motion.div>
                          }
                        />
                        <Route
                          path="/knowledge-base"
                          element={
                            <motion.div
                              key="knowledge-base"
                              initial="initial"
                              animate="in"
                              exit="out"
                              variants={pageVariants}
                              transition={pageTransition}
                              className="h-full"
                            >
                              <KnowledgeBase />
                            </motion.div>
                          }
                        />
                        <Route
                          path="/settings"
                          element={
                            <motion.div
                              key="settings"
                              initial="initial"
                              animate="in"
                              exit="out"
                              variants={pageVariants}
                              transition={pageTransition}
                              className="h-full"
                            >
                              <Settings />
                            </motion.div>
                          }
                        />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AnimatePresence>
          </main>
        </div>

        {/* Unified Chat Widget */}
        <UserChat />
        </div>
      </Router>
    </AIProviderProvider>
  )
}

export default App
