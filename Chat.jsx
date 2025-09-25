import { motion } from 'framer-motion'
import { MessageSquare, Users, Plus } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const Chat = () => {
  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-foreground dali-heading">Team Chat</h1>
        <p className="text-muted-foreground mt-1">Collaborate with your legal team</p>
      </motion.div>

      <Card className="dali-card-shadow">
        <CardHeader>
          <CardTitle className="flex items-center">
            <MessageSquare className="w-5 h-5 mr-2" />
            Conversations
          </CardTitle>
          <CardDescription>Team communication and collaboration</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No conversations yet</h3>
            <p className="text-muted-foreground mb-4">Start a conversation with your team</p>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Conversation
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Chat
