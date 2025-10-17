'use client'

import { Search, TestTube, Palette, Clipboard, Bot, CheckCircle, Lightbulb, Code, Quote } from 'lucide-react'
import CodeBlock from './CodeBlock'
import AccordionSection from './AccordionSection'

const agentTypes = [
  {
    icon: Search,
    title: 'Code Archaeologist',
    color: 'blue',
    emoji: '🔍',
    purpose: 'Understands entire system design within your project',
    useCase: 'Analyzing architecture, identifying components, understanding data flow',
    whenToUse: 'Starting new projects, onboarding to legacy codebases, refactoring decisions'
  },
  {
    icon: TestTube,
    title: 'Test Generator',
    color: 'green',
    emoji: '🧪',
    purpose: 'Writes comprehensive test suites (unit tests, integration tests)',
    useCase: 'Test-driven development, generating tests for server actions and UI components',
    whenToUse: 'TDD workflow, comprehensive test coverage',
    quote: '"A lot of developers don\'t often want to do their own [testing] - encourages TDD workflow"',
    specialNote: 'Can generate "a couple dozen types of tests" for a single function'
  },
  {
    icon: Palette,
    title: 'UI Generator',
    color: 'purple',
    emoji: '🎨',
    purpose: 'Builds frontend components with consistent styling',
    useCase: 'Creating forms, implementing UI for server endpoints',
    whenToUse: 'Building consistent UI components',
    keyBenefit: 'Has "defined specific rules, formats, styling guidelines within its context - reuses same instructions for consistency"',
    example: 'Built an add-item form with proper validation and error handling'
  },
  {
    icon: Clipboard,
    title: 'PM Agent (Project Manager)',
    color: 'orange',
    emoji: '📋',
    purpose: 'Orchestrator that delegates to other specialty agents',
    useCase: 'Starting projects, assigning appropriate agents to tasks',
    whenToUse: 'Complex projects requiring multiple specialized agents',
    participantQuote: '"I created a PM agent. Anytime I\'m starting a project, I always have this go up to work and have it assign the appropriate agents to do that task."',
    pattern: 'Acts as a team leader managing other specialized agents'
  },
]

const howToCreate = [
  {
    title: 'How to Create and Use Sub-Agents',
    content: (
      <div className="space-y-6">
        <div>
          <h5 className="font-bold text-lg mb-3">Creating a Sub-Agent</h5>
          <CodeBlock
            code={`# Inside Claude Code terminal
/agents

# To create a new agent:
1. Choose project-level or cross-project
2. Select "Generate with Claude"
3. Describe the sub-agent's purpose

# Example prompt:
"Create a test generation sub-agent for this inventory
management project that writes comprehensive unit tests
for all server actions and UI components"`}
            language="bash"
          />
        </div>

        <div>
          <h5 className="font-bold text-lg mb-3">Invoking a Sub-Agent</h5>
          <CodeBlock
            code={`Use agent test-generator to create unit tests for the
create-item function in @actions.ts`}
            language="text"
          />
        </div>
      </div>
    )
  }
]

export default function SubAgents() {
  return (
    <section className="section-padding bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Sub-Agents Deep Dive</h2>
          <p className="section-subtitle">
            Specialized AI assistants for focused, consistent development tasks
          </p>
        </div>

        {/* What Are Sub-Agents */}
        <div className="glass-effect rounded-xl p-8 mb-16 border-l-4 border-aws-orange">
          <div className="flex items-start gap-4 mb-4">
            <Bot className="text-aws-orange flex-shrink-0" size={40} />
            <div>
              <h3 className="text-3xl font-bold mb-4">What Are Sub-Agents?</h3>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                Sub-agents are essentially <strong>independent instances of Claude Code</strong> specialized for particular tasks.
              </p>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={18} />
                  <span>Independent context windows separate from main Claude Code</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={18} />
                  <span>Different tool access levels can be configured</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={18} />
                  <span>Specific roles and instructions for consistency</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={18} />
                  <span>Custom permissions per agent</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Common Sub-Agent Types */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold mb-8 text-center">Common Sub-Agent Types</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {agentTypes.map((agent, index) => (
              <div
                key={index}
                className={`glass-effect rounded-xl p-6 card-hover border-l-4 border-${agent.color}-500`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${
                    agent.color === 'blue' ? 'from-blue-400 to-blue-600' :
                    agent.color === 'green' ? 'from-green-400 to-green-600' :
                    agent.color === 'purple' ? 'from-purple-400 to-purple-600' :
                    'from-orange-400 to-orange-600'
                  }`}>
                    <agent.icon className="text-white" size={28} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-bold mb-1">
                      {agent.emoji} {agent.title}
                    </h4>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Purpose:</p>
                    <p className="text-gray-700 dark:text-gray-300">{agent.purpose}</p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Use Case:</p>
                    <p className="text-gray-700 dark:text-gray-300">{agent.useCase}</p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">When to Use:</p>
                    <p className="text-gray-700 dark:text-gray-300">{agent.whenToUse}</p>
                  </div>

                  {agent.quote && (
                    <div className="bg-gray-50 dark:bg-gray-800 rounded p-3 border-l-2 border-gray-300 dark:border-gray-600">
                      <p className="text-sm italic">{agent.quote}</p>
                    </div>
                  )}

                  {agent.specialNote && (
                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded p-3">
                      <p className="text-sm font-semibold">{agent.specialNote}</p>
                    </div>
                  )}

                  {agent.keyBenefit && (
                    <div className="bg-purple-50 dark:bg-purple-900/20 rounded p-3">
                      <p className="text-sm">{agent.keyBenefit}</p>
                    </div>
                  )}

                  {agent.participantQuote && (
                    <div className="bg-orange-50 dark:bg-orange-900/20 rounded p-3 border-l-2 border-orange-400">
                      <Quote className="text-orange-500 mb-2" size={20} />
                      <p className="text-sm italic">{agent.participantQuote}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Creating Sub-Agents */}
        <div className="mb-16">
          <AccordionSection items={howToCreate} />
        </div>

        {/* Configuration Details */}
        <div className="glass-effect rounded-xl p-8 mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Code className="text-aws-orange" size={32} />
            <h3 className="text-2xl font-bold">Sub-Agent Configuration</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold mb-3">Technical Details</h4>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">▸</span>
                  <div>
                    <strong>Location:</strong> Defined in <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">.claude/agents/[name].md</code> markdown files
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">▸</span>
                  <div>
                    <strong>Contains:</strong> Role description, permissions, model choice, color coding for UI
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">▸</span>
                  <div>
                    <strong>Independent Context:</strong> Each sub-agent has its own context window separate from main Claude Code
                  </div>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3">Capabilities</h4>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">▸</span>
                  <div>
                    <strong>Tool Access:</strong> Can configure different tool permissions per sub-agent
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">▸</span>
                  <div>
                    <strong>Reusability:</strong> Can be translated across similar repos
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">▸</span>
                  <div>
                    <strong>Team Sharing:</strong> Commit to version control for team consistency
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Selection Behavior */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-8 mb-16 border-l-4 border-blue-500">
          <div className="flex items-start gap-4">
            <Lightbulb className="text-blue-500 flex-shrink-0" size={32} />
            <div>
              <h3 className="text-2xl font-bold mb-4">How Claude Selects Sub-Agents</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✅</span>
                  <div>
                    <strong>Smart Selection:</strong> Claude Code scans available agents and their descriptions to pick the right one
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-yellow-500 text-xl">⚠️</span>
                  <div>
                    <strong>Not Deterministic:</strong> If multiple agents could handle a task, it might not pick the exact one you want
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-500 text-xl">💡</span>
                  <div>
                    <strong>Best Practice:</strong> Be explicit - "Use the UI generator sub-agent to..." gives more deterministic behavior
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Real Workshop Example */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-8 mb-16 border-2 border-green-500">
          <h3 className="text-2xl font-bold mb-4 text-green-800 dark:text-green-300">
            🎬 Test Generator in Action - Live Workshop Demo
          </h3>
          <div className="space-y-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
              <p className="font-bold mb-2">Task:</p>
              <p className="text-gray-700 dark:text-gray-300">Generate unit test for create-item function</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
              <p className="font-bold mb-2">Command:</p>
              <code className="text-sm bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                Use agent test-generator to create one unit test for the create item function in @actions.ts
              </code>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
              <p className="font-bold mb-3">Process:</p>
              <ol className="space-y-2 text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-green-500">1.</span>
                  <span>Sub-agent invoked (shown with green banner in UI)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-green-500">2.</span>
                  <span>Pulls in relevant information with independent context</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-green-500">3.</span>
                  <span>Looks at existing tests to avoid duplication</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-green-500">4.</span>
                  <span>Builds out unit test that isn't covered</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-green-500">5.</span>
                  <span>Can scale to comprehensive test suites with "couple dozen types of tests"</span>
                </li>
              </ol>
            </div>
          </div>
        </div>

        {/* Why Sub-Agents */}
        <div className="glass-effect rounded-xl p-8 mb-16">
          <h3 className="text-3xl font-bold mb-6">Why Use Sub-Agents?</h3>

          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6 mb-6 border-l-4 border-purple-500">
            <Quote className="text-purple-500 mb-3" size={28} />
            <p className="text-lg italic mb-4">
              "What is the advantage of using that UI sub-agent versus just talking to Claude in the main instance?"
            </p>
            <p className="text-lg font-semibold mb-2">Answer:</p>
            <p className="text-gray-700 dark:text-gray-300">
              "With the UI sub-agent, you have defined specific rules, formats, styling guidelines that you want it to include all within its context.
              So it would reuse that same set of instructions for every type of UI task. If you were to work on independent sessions and just said
              'hey, build in this UI,' that context is changing. It's not necessarily consistent. <strong>The real benefit is consistency.</strong>"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
              <div>
                <strong>Consistent Output:</strong> Same rules, formats, and guidelines every time
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
              <div>
                <strong>Domain Expertise:</strong> Deep knowledge in specific area (testing, UI, etc.)
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
              <div>
                <strong>Reusability:</strong> Write once, use across multiple projects
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
              <div>
                <strong>Team Collaboration:</strong> Share sub-agents across team for standardization
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
              <div>
                <strong>Context Efficiency:</strong> Independent context means no pollution from other tasks
              </div>
            </div>
          </div>
        </div>

        {/* Custom Slash Commands Integration */}
        <div className="glass-effect rounded-xl p-8">
          <h3 className="text-2xl font-bold mb-6">Custom Slash Commands for Sub-Agents</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            You can build in, for example, a 'generate tests' custom slash command that would then invoke the sub-agent
            that you've built to go ahead and build tests for whatever you'd like.
          </p>

          <CodeBlock
            code={`# Custom command that invokes test generator sub-agent
/generate-tests

# Can reference specific directories:
/generate-tests @src/inventory

# Behind the scenes:
- Calls test generator sub-agent at runtime
- Passes in specified directory context
- Builds comprehensive test suite`}
            language="bash"
          />
        </div>
      </div>
    </section>
  )
}
