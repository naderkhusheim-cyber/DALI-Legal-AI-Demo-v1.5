import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Settings as SettingsIcon, User, Bell, Shield, Palette } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { authService } from '@/services/auth'
import { useAIProvider } from '../contexts/AIProviderContext'

const Settings = () => {
  const { aiProvider, setAiProvider } = useAIProvider()
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    title: ''
  })
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    caseUpdates: true
  })
  const [appearance, setAppearance] = useState({
    darkMode: false,
    compactView: false
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadUserSettings()
  }, [])

  const loadUserSettings = async () => {
    try {
      // Load real user data from localStorage
      const userData = JSON.parse(localStorage.getItem('userData') || '{}')
      const settings = JSON.parse(localStorage.getItem('userSettings') || '{}')
      
      setProfile({
        name: userData.name || 'Current User',
        email: userData.email || 'user@example.com',
        title: userData.role || 'User'
      })
      
      setNotifications(settings.notifications || {
        email: true,
        push: true,
        caseUpdates: true
      })
      
      setAppearance(settings.appearance || {
        darkMode: false,
        compactView: false
      })
    } catch (error) {
      console.error('Error loading settings:', error)
    }
  }

  const handleSaveProfile = async () => {
    setLoading(true)
    try {
      // Save to localStorage
      const userData = JSON.parse(localStorage.getItem('userData') || '{}')
      const updatedUserData = { ...userData, ...profile }
      localStorage.setItem('userData', JSON.stringify(updatedUserData))
      
      setMessage('Profile updated successfully!')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      console.error('Error saving profile:', error)
      setMessage('Failed to update profile')
    } finally {
      setLoading(false)
    }
  }

  const handleChangePassword = () => {
    setMessage('Password change feature coming soon!')
    setTimeout(() => setMessage(''), 3000)
  }

  const handleTwoFactorAuth = () => {
    setMessage('Two-factor authentication feature coming soon!')
    setTimeout(() => setMessage(''), 3000)
  }

  const handleViewLoginHistory = () => {
    setMessage('Login history feature coming soon!')
    setTimeout(() => setMessage(''), 3000)
  }
  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-foreground dali-heading">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
      </motion.div>

      {/* Success/Error Message */}
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-green-100 border border-green-300 rounded-lg"
        >
          <p className="text-sm text-green-700">{message}</p>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="dali-card-shadow">
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="w-5 h-5 mr-2" />
              Profile
            </CardTitle>
            <CardDescription>Update your personal information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input 
                id="name" 
                value={profile.name}
                onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                value={profile.email}
                onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="title">Job Title</Label>
              <Input 
                id="title" 
                value={profile.title}
                onChange={(e) => setProfile(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>
            <Button onClick={handleSaveProfile} disabled={loading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </Button>
          </CardContent>
        </Card>

        <Card className="dali-card-shadow">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Bell className="w-5 h-5 mr-2" />
              Notifications
            </CardTitle>
            <CardDescription>Configure your notification preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="email-notifications">Email Notifications</Label>
              <Switch 
                id="email-notifications" 
                checked={notifications.email}
                onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, email: checked }))}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="push-notifications">Push Notifications</Label>
              <Switch 
                id="push-notifications" 
                checked={notifications.push}
                onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, push: checked }))}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="case-updates">Case Updates</Label>
              <Switch 
                id="case-updates" 
                checked={notifications.caseUpdates}
                onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, caseUpdates: checked }))}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="dali-card-shadow">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              Security
            </CardTitle>
            <CardDescription>Manage your security settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full" onClick={handleChangePassword}>Change Password</Button>
            <Button variant="outline" className="w-full" onClick={handleTwoFactorAuth}>Enable Two-Factor Authentication</Button>
            <Button variant="outline" className="w-full" onClick={handleViewLoginHistory}>View Login History</Button>
          </CardContent>
        </Card>

        <Card className="dali-card-shadow">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Palette className="w-5 h-5 mr-2" />
              Appearance
            </CardTitle>
            <CardDescription>Customize your interface</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="dark-mode">Dark Mode</Label>
              <Switch 
                id="dark-mode" 
                checked={appearance.darkMode}
                onCheckedChange={(checked) => setAppearance(prev => ({ ...prev, darkMode: checked }))}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="compact-view">Compact View</Label>
              <Switch 
                id="compact-view" 
                checked={appearance.compactView}
                onCheckedChange={(checked) => setAppearance(prev => ({ ...prev, compactView: checked }))}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="dali-card-shadow">
          <CardHeader>
            <CardTitle className="flex items-center">
              <SettingsIcon className="w-5 h-5 mr-2" />
              AI Configuration
            </CardTitle>
            <CardDescription>Configure AI provider settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="ai-provider">AI Provider</Label>
              <div className="mt-2 space-y-2">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="openai"
                    name="ai-provider"
                    value="openai"
                    checked={aiProvider === 'openai'}
                    onChange={(e) => setAiProvider(e.target.value)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="openai" className="text-sm">OpenAI (GPT-4)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="ollama"
                    name="ai-provider"
                    value="ollama"
                    checked={aiProvider === 'ollama'}
                    onChange={(e) => setAiProvider(e.target.value)}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="ollama" className="text-sm">Ollama (Local LLM)</Label>
                </div>
              </div>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">
                {aiProvider === 'openai' 
                  ? 'Using OpenAI GPT-4 for AI responses. Requires internet connection.'
                  : 'Using local Ollama model. Works offline but may have slower response times.'
                }
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Settings
