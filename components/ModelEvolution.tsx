'use client'

import { Trophy, Rocket, Brain, Sparkles } from 'lucide-react'

const evolutionStages = [
  {
    name: 'Claude 1.0',
    year: '2023',
    description: 'Initial release with strong reasoning capabilities',
    capability: 'General conversation and basic coding assistance',
  },
  {
    name: 'Claude 2.0',
    year: '2023',
    description: 'Enhanced context window and improved coding',
    capability: '100K context window, better code understanding',
  },
  {
    name: 'Claude 3 Family',
    year: '2024',
    description: 'Haiku, Sonnet, and Opus models introduced',
    capability: 'Multimodal inputs, vision, significant performance gains',
  },
  {
    name: 'Sonnet 4.5',
    year: '2025',
    description: 'World\'s best coding model',
    capability: '77% SWE-bench, memory tools, context editing',
    highlight: true,
  },
]

const capabilities = [
  {
    icon: Brain,
    title: 'Memory Tool',
    description: 'Persistent memory across sessions for better context retention and personalized assistance',
  },
  {
    icon: Sparkles,
    title: 'Context Editing',
    description: 'Intelligent context management to optimize token usage and maintain relevant information',
  },
  {
    icon: Rocket,
    title: 'Enhanced Reasoning',
    description: 'Advanced problem-solving capabilities with extended thinking for complex coding tasks',
  },
]

export default function ModelEvolution() {
  return (
    <section id="evolution" className="section-padding bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Claude Sonnet 4.5 Evolution</h2>
          <p className="section-subtitle">
            From the beginning to the world's best coding model
          </p>
        </div>

        {/* Achievement Banner */}
        <div className="bg-gradient-to-r from-purple-gradient-from to-purple-gradient-to rounded-2xl p-8 mb-16 text-white text-center">
          <Trophy className="mx-auto mb-4" size={48} />
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Clone Claude.ai Challenge Result
          </h3>
          <div className="text-5xl md:text-6xl font-bold mb-4">
            10,000+ Lines of Code
          </div>
          <p className="text-xl md:text-2xl opacity-90">
            Built in just 5 hours with Claude Sonnet 4.5
          </p>
        </div>

        {/* Evolution Timeline */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold mb-8 text-center">Model Evolution Timeline</h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-purple-gradient-from to-aws-orange hidden md:block" />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {evolutionStages.map((stage, index) => (
                <div key={index} className="relative">
                  <div
                    className={`glass-effect rounded-xl p-6 card-hover ${
                      stage.highlight
                        ? 'border-2 border-aws-orange shadow-lg'
                        : ''
                    }`}
                  >
                    {stage.highlight && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-aws-orange text-white px-4 py-1 rounded-full text-sm font-bold">
                        Latest
                      </div>
                    )}
                    <div className="text-center">
                      <div className="text-sm text-aws-orange font-bold mb-2">
                        {stage.year}
                      </div>
                      <h4 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                        {stage.name}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300 mb-3 text-sm">
                        {stage.description}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 italic">
                        {stage.capability}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Benchmarks */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold mb-8 text-center">Key Performance Metrics</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-effect rounded-xl p-8 text-center">
              <div className="text-6xl font-bold text-gradient mb-2">77%</div>
              <div className="text-xl font-semibold mb-2">SWE-bench Score</div>
              <p className="text-gray-600 dark:text-gray-300">
                Highest score on real-world software engineering tasks
              </p>
            </div>

            <div className="glass-effect rounded-xl p-8 text-center">
              <div className="text-6xl font-bold text-gradient mb-2">#1</div>
              <div className="text-xl font-semibold mb-2">Coding Model</div>
              <p className="text-gray-600 dark:text-gray-300">
                Top-ranked on multiple coding benchmarks globally
              </p>
            </div>

            <div className="glass-effect rounded-xl p-8 text-center">
              <div className="text-6xl font-bold text-gradient mb-2">200K</div>
              <div className="text-xl font-semibold mb-2">Context Window</div>
              <p className="text-gray-600 dark:text-gray-300">
                Extended context for understanding large codebases
              </p>
            </div>
          </div>
        </div>

        {/* New Capabilities */}
        <div>
          <h3 className="text-3xl font-bold mb-8 text-center">New Sonnet 4.5 Capabilities</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {capabilities.map((capability, index) => (
              <div key={index} className="glass-effect rounded-xl p-6 card-hover">
                <div className="bg-gradient-to-br from-purple-gradient-from to-purple-gradient-to p-4 rounded-lg inline-flex mb-4">
                  <capability.icon className="text-white" size={32} />
                </div>
                <h4 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                  {capability.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  {capability.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
