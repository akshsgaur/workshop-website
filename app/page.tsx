import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import EventOverview from '@/components/EventOverview'
import ModelEvolution from '@/components/ModelEvolution'
import AgenticCoding from '@/components/AgenticCoding'
import ClaudeCodeFeatures from '@/components/ClaudeCodeFeatures'
import BedrockIntegration from '@/components/BedrockIntegration'
import ComprehensiveTutorial from '@/components/ComprehensiveTutorial'
import MCPWorkshop from '@/components/MCPWorkshop'
import SubAgents from '@/components/SubAgents'
import BestPractices from '@/components/BestPractices'
import Resources from '@/components/Resources'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <EventOverview />
      <ModelEvolution />
      <AgenticCoding />
      <ClaudeCodeFeatures />
      <BedrockIntegration />
      <ComprehensiveTutorial />
      <MCPWorkshop />
      <SubAgents />
      <BestPractices />
      <Resources />
      <Footer />
    </main>
  )
}
