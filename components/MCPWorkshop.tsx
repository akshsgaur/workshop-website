'use client'

import { Globe, Eye, Settings, TestTube, Zap, CheckCircle, AlertCircle } from 'lucide-react'
import AccordionSection from './AccordionSection'
import CodeBlock from './CodeBlock'

const exerciseParts = [
  {
    title: 'Part 1: Installing the Playwright MCP Server (3 minutes)',
    content: (
      <div className="space-y-4">
        <p className="text-gray-600 dark:text-gray-300">
          Extend Claude Code with browser automation capabilities by installing the Playwright MCP server.
        </p>

        <div className="space-y-4">
          <div>
            <h5 className="font-bold text-lg mb-2">Task 1.1: Add the Playwright MCP Server</h5>
            <p className="mb-2">Outside of Claude Code, in your terminal, run:</p>
            <CodeBlock
              code='claude mcp add playwright "npx -y @modelcontextprotocol/server-playwright"'
              language="bash"
            />
            <div className="mt-2 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-3">
              <p className="text-sm"><strong>Note:</strong> The -y flag automatically installs the package without prompting.</p>
            </div>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-2">Task 1.2: Verify Installation</h5>
            <p className="mb-2">Check that the server was added:</p>
            <CodeBlock
              code='cat ~/.claude/config.json | grep playwright'
              language="bash"
            />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">You should see the Playwright server configuration.</p>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-2">Task 1.3: Restart Claude Code</h5>
            <CodeBlock
              code={'# Exit Claude Code if running\n# Then restart\nclaude\n#after Claude Code starts\n/mcp'}
              language="bash"
            />
          </div>

          <div>
            <h5 className="font-bold text-lg mb-2">Task 1.4: Test Basic Browser Control</h5>
            <p className="mb-2">In Claude Code, request:</p>
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded italic">
              Use the Playwright MCP you have access to to navigate to https://claude.ai to verify Playwright is working
            </div>
          </div>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 mt-4">
          <div className="flex items-start gap-2">
            <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
            <div>
              <p className="font-bold">Success Criteria:</p>
              <p className="text-sm">Claude confirms Playwright is functioning</p>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    title: 'Part 2: Configuring Permissions (3 minutes)',
    content: (
      <div className="space-y-4">
        <p className="text-gray-600 dark:text-gray-300">
          Learn to manage MCP server permissions for smooth workflow.
        </p>

        <div className="space-y-4">
          <div>
            <h5 className="font-bold text-lg mb-2">Task 2.1: Experience Permission Prompts</h5>
            <p className="mb-2">Start your development server in proxy mode:</p>
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded italic mb-2">
              Start the development server in proxy mode so the browser can access localhost:3000
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-3 my-2">
              <p className="text-sm"><strong>Note:</strong> Proxy mode is essential for MCP servers to access your local development server.</p>
            </div>
            <p className="mb-2">Then request:</p>
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded italic">
              Open a browser and navigate to localhost:3000, then take a screenshot of the application
            </div>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-2">Task 2.2: Configure Automatic Permissions</h5>
            <p className="mb-2">Open .claude/settings.local.json in your editor:</p>
            <CodeBlock
              code={'{\n  "allow": [\n    "mcp__playwright"\n  ]\n}'}
              language="json"
            />
            <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-3 mt-2">
              <p className="text-sm"><strong>Important:</strong> Note the double underscore (__) in mcp__playwright.</p>
            </div>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-2">Task 2.3: Restart and Verify</h5>
            <p className="mb-2">Restart Claude Code, then test:</p>
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded italic">
              Navigate to localhost:3000 and take another screenshot
            </div>
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mt-4">
          <h6 className="font-bold mb-2">Understanding Permission Levels</h6>
          <ul className="space-y-1 text-sm">
            <li>• <strong>Project settings</strong> (.claude/settings.json): Share with team</li>
            <li>• <strong>Local settings</strong> (.claude/settings.local.json): Your machine only</li>
            <li>• <strong>Granular permissions</strong>: Can specify individual tools if needed</li>
          </ul>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 mt-4">
          <div className="flex items-start gap-2">
            <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
            <div>
              <p className="font-bold">Success Criteria:</p>
              <ul className="text-sm space-y-1 mt-1">
                <li>• No permission prompts appear</li>
                <li>• Browser operations execute smoothly</li>
                <li>• Screenshot is captured automatically</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    title: 'Part 3: Visual Development Workflow (4 minutes)',
    content: (
      <div className="space-y-4">
        <p className="text-gray-600 dark:text-gray-300">
          Experience how browser automation transforms UI development.
        </p>

        <div className="space-y-4">
          <div>
            <h5 className="font-bold text-lg mb-2">Task 3.1: Identify a UI Issue</h5>
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded italic">
              Analyze the current UI and identify three specific visual improvements that would make the interface more professional
            </div>
            <p className="mt-2 text-sm">Claude will take screenshots, analyze the design, and provide recommendations.</p>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-2">Task 3.2: Implement Visual Improvements</h5>
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded italic">
              Implement the [chosen improvement] and use the browser to verify the changes look good
            </div>
            <p className="mt-2 text-sm">Watch as Claude makes changes, refreshes the browser, and compares before/after.</p>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-2">Task 3.3: Iterative Refinement</h5>
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded italic">
              The change is good but [describe adjustment needed]. Refine it and show me the result
            </div>
          </div>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 mt-4">
          <div className="flex items-start gap-2">
            <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
            <div>
              <p className="font-bold">Success Criteria:</p>
              <ul className="text-sm space-y-1 mt-1">
                <li>• Claude uses visual feedback to guide improvements</li>
                <li>• Changes are verified in the browser</li>
                <li>• Iterative refinement based on actual visual results</li>
                <li>• Final UI looks noticeably better</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    title: 'Part 4: Automated Visual Testing (4 minutes)',
    content: (
      <div className="space-y-4">
        <p className="text-gray-600 dark:text-gray-300">
          Use Playwright for sophisticated visual workflows and testing.
        </p>

        <div className="space-y-4">
          <div>
            <h5 className="font-bold text-lg mb-2">Task 4.1: Test Component Generation</h5>
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded text-sm">
              <p className="italic mb-2">Test the component generation feature by:</p>
              <ol className="list-decimal list-inside space-y-1">
                <li>Navigating to the app</li>
                <li>Entering "Create a testimonial card with 5-star rating" in the input</li>
                <li>Clicking generate</li>
                <li>Taking a screenshot of the result</li>
                <li>Evaluating if the generated component matches the request</li>
              </ol>
            </div>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-2">Task 4.2: Test Responsive Design</h5>
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded text-sm">
              <p className="italic mb-2">Check how the application looks on mobile by:</p>
              <ol className="list-decimal list-inside space-y-1">
                <li>Resizing the browser to iPhone 14 dimensions (390x844)</li>
                <li>Taking a screenshot</li>
                <li>Identifying any layout issues</li>
                <li>Suggesting responsive improvements</li>
              </ol>
            </div>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-2">Task 4.3: Implement Responsive Fixes</h5>
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded italic">
              Fix the mobile layout issues you identified, testing the changes at both mobile and desktop sizes
            </div>
          </div>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 mt-4">
          <div className="flex items-start gap-2">
            <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
            <div>
              <p className="font-bold">Success Criteria:</p>
              <ul className="text-sm space-y-1 mt-1">
                <li>• Automated testing flow executes completely</li>
                <li>• Visual issues are identified through screenshots</li>
                <li>• Responsive problems are detected and fixed</li>
                <li>• Changes verified at multiple viewport sizes</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    title: 'Part 5: Advanced Browser Interactions (2 minutes)',
    content: (
      <div className="space-y-4">
        <p className="text-gray-600 dark:text-gray-300">
          Explore sophisticated browser automation capabilities.
        </p>

        <div className="space-y-4">
          <div>
            <h5 className="font-bold text-lg mb-2">Task 5.1: Form Interaction Testing</h5>
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded text-sm">
              <p className="italic mb-2">Test the component generation form by:</p>
              <ol className="list-decimal list-inside space-y-1">
                <li>Trying to submit an empty prompt (should show validation)</li>
                <li>Entering a very long prompt (test text wrapping)</li>
                <li>Rapidly clicking generate multiple times (test loading states)</li>
                <li>Document any issues found</li>
              </ol>
            </div>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-2">Task 5.2: Visual Regression Check</h5>
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded text-sm">
              <p className="italic mb-2">Create a simple visual regression check by:</p>
              <ol className="list-decimal list-inside space-y-1">
                <li>Taking a screenshot of the current home page</li>
                <li>Making a small styling change to the header</li>
                <li>Taking another screenshot</li>
                <li>Comparing them to identify what changed</li>
              </ol>
            </div>
          </div>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 mt-4">
          <div className="flex items-start gap-2">
            <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
            <div>
              <p className="font-bold">Success Criteria:</p>
              <ul className="text-sm space-y-1 mt-1">
                <li>• Form interactions are tested automatically</li>
                <li>• Edge cases are identified</li>
                <li>• Visual changes are detected and reported</li>
                <li>• Issues are documented clearly</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    title: 'Challenge: Automated UI Improvement Pipeline (Optional, 5 minutes)',
    content: (
      <div className="space-y-4">
        <div className="bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 p-4">
          <p className="font-bold text-lg mb-2">The Challenge</p>
          <p className="text-sm">Create an automated pipeline that continuously improves the UI based on visual analysis.</p>
        </div>

        <div className="space-y-4">
          <div>
            <h5 className="font-bold text-lg mb-2">Task C.1: Build the Improvement Pipeline</h5>
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded text-sm">
              <p className="italic mb-2">Create an automated UI improvement process:</p>
              <ol className="list-decimal list-inside space-y-1">
                <li>Screenshot the current application</li>
                <li>Analyze the design for issues using these criteria:
                  <ul className="list-disc list-inside ml-4 mt-1">
                    <li>Color contrast accessibility</li>
                    <li>Consistent spacing</li>
                    <li>Visual hierarchy</li>
                    <li>Professional appearance</li>
                  </ul>
                </li>
                <li>Fix the most critical issue</li>
                <li>Verify the fix visually</li>
                <li>Document what was changed and why</li>
                <li>Repeat for the next issue if time allows</li>
              </ol>
            </div>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-2">Task C.2: Review the Improvements</h5>
            <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded italic">
              Show me a before/after comparison of all the improvements you made
            </div>
          </div>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 mt-4">
          <div className="flex items-start gap-2">
            <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
            <div>
              <p className="font-bold">Success Metrics:</p>
              <ul className="text-sm space-y-1 mt-1">
                <li>• Multiple improvements implemented automatically</li>
                <li>• Each change verified visually</li>
                <li>• Clear documentation of changes</li>
                <li>• Noticeable overall improvement in UI quality</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  },
]

export default function MCPWorkshop() {
  return (
    <section id="mcp" className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">MCP Workshop Exercise</h2>
          <p className="section-subtitle">
            Extending Claude Code with Browser Automation
          </p>
        </div>

        {/* Introduction */}
        <div className="glass-effect rounded-xl p-8 mb-12">
          <div className="flex items-start gap-4 mb-4">
            <Globe className="text-aws-orange flex-shrink-0" size={32} />
            <div>
              <h3 className="text-2xl font-bold mb-2">Introduction</h3>
              <p className="text-gray-600 dark:text-gray-300">
                You've mastered Claude Code's built-in capabilities, but what if you could give it eyes to see your application and hands to interact with it?
                In this exercise, you'll extend Claude Code with the Playwright MCP server, transforming it from a code assistant into a visual development
                partner that can see, interact with, and iteratively improve your UI based on real visual feedback.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Eye className="text-blue-500" size={20} />
                <span className="font-bold">Required Tasks</span>
              </div>
              <p className="text-sm">12-14 minutes</p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="text-purple-500" size={20} />
                <span className="font-bold">Optional Challenge</span>
              </div>
              <p className="text-sm">Additional 5 minutes</p>
            </div>
          </div>
        </div>

        {/* Exercise Parts */}
        <AccordionSection items={exerciseParts} />

        {/* Key Takeaways */}
        <div className="mt-12 glass-effect rounded-xl p-8">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <TestTube className="text-aws-orange" size={28} />
            Key Takeaways
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold mb-3">What You Learned</h4>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Installing and configuring MCP servers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Managing permissions for smooth workflows</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Visual-driven development with browser automation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Automated testing and visual regression checks</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3">Best Practices</h4>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">→</span>
                  <span>Use proxy mode for localhost access</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">→</span>
                  <span>Configure permissions in settings.local.json</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">→</span>
                  <span>Leverage visual feedback for iterative improvements</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-aws-orange">→</span>
                  <span>Test at multiple viewport sizes</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
