'use client'

import { Terminal, Search, Shield, HardDrive, Puzzle, GitBranch, Cog, TrendingUp } from 'lucide-react'
import FeatureCard from './FeatureCard'

const features = [
  {
    icon: Terminal,
    title: 'Local Execution',
    description: 'Runs entirely on your machine with full control over your development environment and data privacy'
  },
  {
    icon: Search,
    title: 'Agentic Search',
    description: 'Intelligent code search that understands context and finds relevant code patterns across your entire codebase'
  },
  {
    icon: Shield,
    title: 'Permission System',
    description: 'Granular control over what Claude can access and modify, with approval prompts for sensitive operations'
  },
  {
    icon: HardDrive,
    title: 'Built-in Tools',
    description: 'Comprehensive toolset including file operations, bash execution, grep, and more - all optimized for coding'
  },
  {
    icon: Puzzle,
    title: 'IDE Integration',
    description: 'Seamless integration with VS Code and other popular IDEs for inline suggestions and context awareness'
  },
  {
    icon: GitBranch,
    title: 'Checkpointing',
    description: 'Save and resume sessions, rollback changes, and experiment safely with automatic state management'
  },
  {
    icon: Cog,
    title: 'Agent SDK',
    description: 'Build custom agents and workflows with Python/TypeScript SDK for specialized development tasks'
  },
  {
    icon: Terminal,
    title: 'Sub-agents',
    description: 'Deploy specialized sub-agents for focused tasks like testing, documentation, or code review'
  },
]

export default function ClaudeCodeFeatures() {
  return (
    <section id="features" className="section-padding bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Claude Code Core Features</h2>
          <p className="section-subtitle">
            Enterprise-grade AI coding with security, control, and power
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              gradient={index % 2 === 0}
            />
          ))}
        </div>

        {/* Enterprise Results */}
        <div className="bg-gradient-to-r from-aws-dark to-gray-800 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-aws-orange px-4 py-2 rounded-full mb-4">
                <TrendingUp size={20} />
                <span className="font-bold">Case Study</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Ramp: 10,000 Lines in 5 Hours
              </h3>
              <p className="text-xl text-white/90 mb-6">
                Engineering team at Ramp used Claude Sonnet 4.5 to clone Claude.ai, generating over 10,000 lines of production-quality code in just 5 hours.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">✓</span>
                  <span>Full-stack application with React and Node.js</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">✓</span>
                  <span>Complex state management and real-time features</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">✓</span>
                  <span>Production-ready code with proper error handling</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">✓</span>
                  <span>Comprehensive test coverage included</span>
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
                <div className="text-5xl font-bold mb-2">10K+</div>
                <div className="text-sm opacity-90">Lines of Code</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
                <div className="text-5xl font-bold mb-2">5h</div>
                <div className="text-sm opacity-90">Development Time</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
                <div className="text-5xl font-bold mb-2">100%</div>
                <div className="text-sm opacity-90">Functional</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
                <div className="text-5xl font-bold mb-2">0</div>
                <div className="text-sm opacity-90">Major Bugs</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
