'use client'

import { Bot, Workflow, Cpu, ArrowRight } from 'lucide-react'

export default function AgenticCoding() {
  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Understanding Agentic Coding</h2>
          <p className="section-subtitle">
            The evolution from simple LLMs to intelligent autonomous agents
          </p>
        </div>

        {/* Progression Diagram */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="glass-effect rounded-xl p-8 text-center card-hover">
            <Cpu className="mx-auto mb-4 text-purple-gradient-from" size={48} />
            <h3 className="text-2xl font-bold mb-4">Single LLM</h3>
            <ul className="text-left space-y-2 text-gray-600 dark:text-gray-300">
              <li>• One-shot responses</li>
              <li>• No memory between calls</li>
              <li>• Limited context</li>
              <li>• User drives all actions</li>
            </ul>
          </div>

          <div className="relative">
            <div className="hidden md:flex absolute top-1/2 -left-6 transform -translate-y-1/2 text-aws-orange">
              <ArrowRight size={24} />
            </div>
            <div className="glass-effect rounded-xl p-8 text-center card-hover border-2 border-aws-orange">
              <Workflow className="mx-auto mb-4 text-aws-orange" size={48} />
              <h3 className="text-2xl font-bold mb-4">Workflows</h3>
              <ul className="text-left space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Multi-step processes</li>
                <li>• Chained operations</li>
                <li>• Some state management</li>
                <li>• Predefined paths</li>
              </ul>
            </div>
            <div className="hidden md:flex absolute top-1/2 -right-6 transform -translate-y-1/2 text-aws-orange">
              <ArrowRight size={24} />
            </div>
          </div>

          <div className="glass-effect rounded-xl p-8 text-center card-hover bg-gradient-to-br from-purple-gradient-from/10 to-purple-gradient-to/10 border-2 border-purple-gradient-from">
            <Bot className="mx-auto mb-4 text-purple-gradient-to" size={48} />
            <h3 className="text-2xl font-bold mb-4">Agents</h3>
            <ul className="text-left space-y-2 text-gray-600 dark:text-gray-300">
              <li>• Autonomous decision-making</li>
              <li>• Tool usage & execution</li>
              <li>• Persistent memory</li>
              <li>• Goal-oriented behavior</li>
            </ul>
          </div>
        </div>

        {/* What Defines an Agent */}
        <div className="glass-effect rounded-xl p-8 mb-16 border-l-4 border-aws-orange">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Bot className="text-aws-orange" size={32} />
            What Defines an Agent?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-lg mb-3 text-gray-900 dark:text-white">Key Characteristics</h4>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">▸</span>
                  <span><strong>Autonomy:</strong> Makes decisions independently based on goals</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">▸</span>
                  <span><strong>Tool Use:</strong> Can execute functions and use external tools</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">▸</span>
                  <span><strong>Memory:</strong> Maintains context across interactions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">▸</span>
                  <span><strong>Iteration:</strong> Refines outputs through feedback loops</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-3 text-gray-900 dark:text-white">Capabilities</h4>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-purple-gradient-from">▸</span>
                  <span>Plan and execute multi-step tasks</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-gradient-from">▸</span>
                  <span>Recover from errors autonomously</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-gradient-from">▸</span>
                  <span>Interact with external systems</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-gradient-from">▸</span>
                  <span>Learn from interactions over time</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Future Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-effect rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Current State</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Agents assist developers by automating repetitive tasks, generating code, and providing intelligent suggestions within structured workflows.
            </p>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li>✓ Code completion and generation</li>
              <li>✓ Bug fixing and refactoring</li>
              <li>✓ Documentation generation</li>
              <li>✓ Test case creation</li>
            </ul>
          </div>

          <div className="glass-effect rounded-xl p-8 bg-gradient-to-br from-purple-gradient-from/10 to-purple-gradient-to/10 border-2 border-purple-gradient-from">
            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Future Goal</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Fully autonomous agents that can understand requirements, architect solutions, implement features, test, deploy, and maintain systems with minimal human intervention.
            </p>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li>→ End-to-end feature development</li>
              <li>→ Intelligent architecture decisions</li>
              <li>→ Self-healing systems</li>
              <li>→ Continuous optimization</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
