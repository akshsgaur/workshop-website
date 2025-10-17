'use client'

import { Lightbulb, FileText, Shield, Zap, Users, Target } from 'lucide-react'

const practices = [
  {
    category: 'Context Management',
    icon: FileText,
    color: 'aws-orange',
    tips: [
      'Keep .claude.md files focused and up-to-date with current project structure',
      'Use nested .claude.md files for different modules or microservices',
      'Include coding standards, naming conventions, and architecture decisions',
      'Add examples of good code patterns specific to your project',
    ]
  },
  {
    category: 'Workflow Optimization',
    icon: Zap,
    color: 'purple-gradient-from',
    tips: [
      'Use Plan Mode for complex refactoring tasks to review strategy first',
      'Create custom slash commands for repetitive workflows',
      'Leverage sub-agents for specialized tasks like testing or documentation',
      'Take advantage of checkpointing for experimental changes',
    ]
  },
  {
    category: 'Safety & Control',
    icon: Shield,
    color: 'green-500',
    tips: [
      'Configure permissions to restrict access to sensitive files',
      'Require approval for write operations on critical paths',
      'Use hooks to enforce quality gates (linting, formatting)',
      'Regularly review Claude\'s proposed changes before applying',
    ]
  },
  {
    category: 'Team Collaboration',
    icon: Users,
    color: 'blue-500',
    tips: [
      'Commit .claude.md files to version control for team consistency',
      'Document custom commands and sub-agents in team wiki',
      'Share successful prompts and patterns with teammates',
      'Establish team guidelines for Claude usage and approvals',
    ]
  },
  {
    category: 'Performance Tips',
    icon: Target,
    color: 'aws-orange',
    tips: [
      'Be specific in your prompts to reduce back-and-forth',
      'Use file mentions (@) to provide direct context',
      'Leverage agentic search for large codebase navigation',
      'Clear context periodically to maintain focus',
    ]
  },
]

const quickReference = [
  { command: '/init', description: 'Initialize project with .claude.md' },
  { command: '/plan [task]', description: 'Create execution plan before running' },
  { command: '/context show', description: 'View current context' },
  { command: '@filename', description: 'Reference specific files' },
  { command: 'Ctrl+C', description: 'Pause current operation' },
  { command: 'Ctrl+C Ctrl+C', description: 'Stop and reset task' },
  { command: '/resume', description: 'Continue previous session' },
  { command: '/sessions list', description: 'View recent sessions' },
]

export default function BestPractices() {
  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Best Practices</h2>
          <p className="section-subtitle">
            Pro tips for maximizing productivity with Claude Code
          </p>
        </div>

        {/* Best Practices Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {practices.map((practice, index) => (
            <div key={index} className="glass-effect rounded-xl p-8 card-hover">
              <div className="flex items-center gap-4 mb-6">
                <div className={`bg-${practice.color} p-3 rounded-lg`}>
                  <practice.icon className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold">{practice.category}</h3>
              </div>
              <ul className="space-y-3">
                {practice.tips.map((tip, tipIndex) => (
                  <li key={tipIndex} className="flex items-start gap-3">
                    <Lightbulb className={`text-${practice.color} flex-shrink-0 mt-1`} size={18} />
                    <span className="text-gray-600 dark:text-gray-300">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Quick Reference */}
        <div className="glass-effect rounded-xl p-8">
          <h3 className="text-3xl font-bold mb-8 text-center">Quick Reference</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickReference.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg"
              >
                <code className="bg-aws-orange/10 text-aws-orange px-3 py-1 rounded font-mono text-sm font-bold whitespace-nowrap">
                  {item.command}
                </code>
                <span className="text-gray-600 dark:text-gray-300 text-sm">
                  {item.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
