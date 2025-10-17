'use client'

import CodeBlock from './CodeBlock'
import AccordionSection from './AccordionSection'

const beginnerContent = [
  {
    title: '1. Setup & Initialization',
    content: (
      <div className="space-y-4">
        <p>Get started with Claude Code in minutes:</p>
        <CodeBlock code="npm install -g @anthropic-ai/claude-code\n\nclaude-code login" language="bash" />
        <p className="mt-4">Verify installation:</p>
        <CodeBlock code="claude-code --version\nclaude-code --help" language="bash" />
      </div>
    )
  },
  {
    title: '2. Initialize Your Project with /init',
    content: (
      <div className="space-y-4">
        <p>The /init command analyzes your project and creates a custom .claude.md file:</p>
        <CodeBlock code="cd your-project\nclaude-code /init" language="bash" />
        <p className="mt-4">This creates a project-specific context file that helps Claude understand your codebase structure, dependencies, and coding patterns.</p>
      </div>
    )
  },
  {
    title: '3. Basic Bug Fixing Workflow',
    content: (
      <div className="space-y-4">
        <p>Ask Claude to find and fix bugs naturally:</p>
        <CodeBlock
          code={`> Find the bug in utils/validator.ts and fix it

Claude will:
1. Read the file
2. Analyze the code
3. Identify the issue
4. Propose a fix
5. Apply changes with your approval`}
          language="text"
        />
      </div>
    )
  },
  {
    title: '4. Escape and Double Escape',
    content: (
      <div className="space-y-4">
        <p>Control Claude's execution with escape commands:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Single Escape (Ctrl+C):</strong> Pause current operation, Claude can resume</li>
          <li><strong>Double Escape (Ctrl+C twice):</strong> Completely stop and reset the current task</li>
        </ul>
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 mt-4">
          <p className="font-bold">Pro Tip:</p>
          <p>Use single escape to pause and review proposed changes before they're applied.</p>
        </div>
      </div>
    )
  },
  {
    title: '5. Plan Mode',
    content: (
      <div className="space-y-4">
        <p>For complex tasks, use Plan Mode to review the approach before execution:</p>
        <CodeBlock
          code={`> /plan Refactor the authentication system to use JWT

Claude creates a detailed plan:
1. Update auth middleware
2. Modify user model
3. Create JWT utility functions
4. Update tests
5. Migration strategy

Approve or modify the plan before execution.`}
          language="text"
        />
      </div>
    )
  },
  {
    title: '6. Bash Mode',
    content: (
      <div className="space-y-4">
        <p>Execute shell commands directly through Claude:</p>
        <CodeBlock
          code={`> Run the test suite and fix any failing tests

Claude will:
- Execute: npm test
- Analyze failures
- Fix the issues
- Re-run tests to verify`}
          language="text"
        />
      </div>
    )
  },
  {
    title: '7. Nested claude.md Files',
    content: (
      <div className="space-y-4">
        <p>Create directory-specific context for better organization:</p>
        <CodeBlock
          code={`project/
├── .claude.md (root context)
├── frontend/
│   └── .claude.md (frontend-specific guidelines)
└── backend/
    └── .claude.md (backend-specific guidelines)`}
          language="text"
        />
        <p className="mt-4">Claude automatically uses the most specific .claude.md file based on the current working directory.</p>
      </div>
    )
  },
  {
    title: '8. /context Command',
    content: (
      <div className="space-y-4">
        <p>Manage and view current context:</p>
        <CodeBlock
          code={`/context show         # View current context\n/context add @file    # Add file to context\n/context clear        # Clear context\n/context save         # Save context for later`}
          language="bash"
        />
      </div>
    )
  },
]

const intermediateContent = [
  {
    title: 'MCP Servers (Model Context Protocol)',
    content: (
      <div className="space-y-4">
        <p>Extend Claude Code with MCP servers for specialized capabilities:</p>
        <CodeBlock
          code={`// Example: Playwright MCP Server for browser automation
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["-y", "@anthropic-ai/mcp-playwright"]
    }
  }
}`}
          language="json"
        />
        <p className="mt-4">Now Claude can automate browser testing:</p>
        <CodeBlock
          code={`> Create an end-to-end test that logs in and verifies the dashboard

Claude uses Playwright MCP to generate and run browser tests`}
          language="text"
        />
      </div>
    )
  },
  {
    title: 'Permission Management',
    content: (
      <div className="space-y-4">
        <p>Fine-grained control over Claude's access:</p>
        <CodeBlock
          code={`// .claude/permissions.json
{
  "allowed": {
    "read": ["src/**/*", "tests/**/*"],
    "write": ["src/**/*"],
    "execute": ["npm", "git"]
  },
  "denied": {
    "read": [".env", "secrets/**/*"],
    "write": ["package.json", "tsconfig.json"]
  },
  "requireApproval": {
    "write": ["src/core/**/*"],
    "execute": ["rm", "git push"]
  }
}`}
          language="json"
        />
      </div>
    )
  },
  {
    title: 'Visual Feedback',
    content: (
      <div className="space-y-4">
        <p>Claude Code provides rich visual feedback:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Thinking indicator:</strong> Shows when Claude is processing</li>
          <li><strong>Diff preview:</strong> Review changes before applying</li>
          <li><strong>Progress bars:</strong> Track long-running operations</li>
          <li><strong>Color-coded output:</strong> Errors, warnings, success messages</li>
        </ul>
      </div>
    )
  },
  {
    title: 'Resume Feature',
    content: (
      <div className="space-y-4">
        <p>Never lose progress with automatic session management:</p>
        <CodeBlock
          code={`# Session was interrupted? Just resume:\nclaude-code resume\n\n# Or resume a specific session:\nclaude-code resume --session abc123\n\n# List recent sessions:\nclaude-code sessions list`}
          language="bash"
        />
      </div>
    )
  },
  {
    title: 'File Mentions with @',
    content: (
      <div className="space-y-4">
        <p>Reference files directly in your prompts:</p>
        <CodeBlock
          code={`> Refactor @src/utils/validator.ts to use Zod instead of manual validation\n\n> Add error handling similar to @src/api/auth.ts in the new endpoint\n\n> Create tests for @src/components/Button.tsx`}
          language="text"
        />
      </div>
    )
  },
]

const advancedContent = [
  {
    title: 'Sub-agents Overview',
    content: (
      <div className="space-y-4">
        <p>Deploy specialized sub-agents for focused tasks. Available types:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>general-purpose:</strong> Complex multi-step tasks, research, file search</li>
          <li><strong>code-reviewer:</strong> Automated code review and quality checks</li>
          <li><strong>test-runner:</strong> Run tests, analyze failures, suggest fixes</li>
          <li><strong>doc-writer:</strong> Generate comprehensive documentation</li>
        </ul>
      </div>
    )
  },
  {
    title: 'Creating Custom Sub-agents',
    content: (
      <div className="space-y-4">
        <p>Define your own sub-agents in .claude/agents/:</p>
        <CodeBlock
          code={`// .claude/agents/security-auditor.json
{
  "name": "security-auditor",
  "description": "Performs security audits on code",
  "tools": ["Read", "Grep", "Bash"],
  "prompt": "You are a security expert. Analyze code for vulnerabilities including SQL injection, XSS, CSRF, and insecure dependencies. Provide detailed reports with severity levels and remediation steps.",
  "autoRun": {
    "onFileChange": ["src/**/*.ts", "src/**/*.js"],
    "pattern": "(password|token|secret|api[_-]key)"
  }
}`}
          language="json"
        />
      </div>
    )
  },
  {
    title: 'Custom Slash Commands',
    content: (
      <div className="space-y-4">
        <p>Create project-specific commands:</p>
        <CodeBlock
          code={`// .claude/commands/deploy.md
Deploy the application to staging:

1. Run all tests
2. Build the production bundle
3. Update environment variables
4. Deploy to AWS using CDK
5. Run smoke tests
6. Notify team on Slack`}
          language="markdown"
        />
        <p className="mt-4">Use with:</p>
        <CodeBlock code="> /deploy" language="text" />
      </div>
    )
  },
  {
    title: 'Hooks (Pre-tool and Post-tool)',
    content: (
      <div className="space-y-4">
        <p>Run scripts before or after Claude uses tools:</p>
        <CodeBlock
          code={`// .claude/hooks/pre-write.sh
#!/bin/bash
# Run before Claude writes any file
echo "Backing up file: $CLAUDE_FILE_PATH"
cp "$CLAUDE_FILE_PATH" ".claude/backups/$(date +%s)-$(basename $CLAUDE_FILE_PATH)"

// .claude/hooks/post-bash.sh
#!/bin/bash
# Run after Claude executes bash commands
if [ "$CLAUDE_EXIT_CODE" -ne 0 ]; then
  echo "Command failed, logging error"
  echo "$CLAUDE_COMMAND" >> .claude/failed-commands.log
fi`}
          language="bash"
        />
      </div>
    )
  },
  {
    title: 'Running Parallel Instances',
    content: (
      <div className="space-y-4">
        <p>Run multiple Claude instances simultaneously:</p>
        <CodeBlock
          code={`# Terminal 1: Frontend work
claude-code --workspace frontend

# Terminal 2: Backend work
claude-code --workspace backend

# Terminal 3: Documentation
claude-code --workspace docs`}
          language="bash"
        />
        <p className="mt-4">Each instance maintains separate context and history.</p>
      </div>
    )
  },
  {
    title: 'Claude Agent SDK',
    content: (
      <div className="space-y-4">
        <p>Build programmatic workflows with the SDK:</p>
        <CodeBlock
          code={`// Python example
from claude_agent import Agent, Task

agent = Agent(model="claude-sonnet-4.5")

# Define a complex workflow
workflow = [
    Task("analyze_codebase", "Find all TODO comments"),
    Task("prioritize", "Rank TODOs by complexity"),
    Task("implement", "Fix top 5 TODOs"),
    Task("test", "Run relevant tests"),
    Task("commit", "Create git commit with changes")
]

result = agent.execute_workflow(workflow)
print(result.summary)`}
          language="python"
        />
      </div>
    )
  },
]

export default function ComprehensiveTutorial() {
  return (
    <section id="tutorial" className="section-padding bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Comprehensive Tutorial</h2>
          <p className="section-subtitle">
            From beginner to advanced: master Claude Code step by step
          </p>
        </div>

        {/* Beginner */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-green-500 text-white px-4 py-2 rounded-full font-bold">
              Beginner
            </div>
            <h3 className="text-3xl font-bold">Getting Started</h3>
          </div>
          <AccordionSection items={beginnerContent} />
        </div>

        {/* Intermediate */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-aws-orange text-white px-4 py-2 rounded-full font-bold">
              Intermediate
            </div>
            <h3 className="text-3xl font-bold">Advanced Features</h3>
          </div>
          <AccordionSection items={intermediateContent} />
        </div>

        {/* Advanced */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-purple-gradient-from text-white px-4 py-2 rounded-full font-bold">
              Advanced
            </div>
            <h3 className="text-3xl font-bold">Power User Features</h3>
          </div>
          <AccordionSection items={advancedContent} />
        </div>
      </div>
    </section>
  )
}
