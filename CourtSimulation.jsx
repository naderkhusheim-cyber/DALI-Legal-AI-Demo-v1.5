import { motion } from 'framer-motion'
import { Scale, Users, FileText, Gavel } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const CourtSimulation = () => {
  return (
    <div className="p-6 space-y-6 bg-background min-h-full">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-foreground dali-heading">Court Simulation</h1>
        <p className="text-muted-foreground mt-1">Practice with realistic courtroom scenarios</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="dali-card-shadow dali-hover-lift">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Scale className="w-5 h-5 mr-2" />
              Civil Cases
            </CardTitle>
            <CardDescription>Practice civil litigation scenarios</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">Start Simulation</Button>
          </CardContent>
        </Card>

        <Card className="dali-card-shadow dali-hover-lift">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Gavel className="w-5 h-5 mr-2" />
              Criminal Cases
            </CardTitle>
            <CardDescription>Criminal law simulation environment</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">Start Simulation</Button>
          </CardContent>
        </Card>

        <Card className="dali-card-shadow dali-hover-lift">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Mock Trials
            </CardTitle>
            <CardDescription>Full courtroom experience</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">Start Simulation</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default CourtSimulation
