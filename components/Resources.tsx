'use client'

import { Book, Github, FileText, Video, MessageCircle, ExternalLink } from 'lucide-react'

const resourceCategories = [
  {
    title: 'Official Documentation',
    icon: Book,
    links: [
      { name: 'Claude Code Documentation', url: 'https://docs.claude.com/claude-code' },
      { name: 'Amazon Bedrock Documentation', url: 'https://docs.aws.amazon.com/bedrock' },
      { name: 'Anthropic API Reference', url: 'https://docs.anthropic.com' },
      { name: 'Model Context Protocol (MCP)', url: 'https://modelcontextprotocol.io' },
    ]
  },
  {
    title: 'Code & Examples',
    icon: Github,
    links: [
      { name: 'Claude Code GitHub', url: 'https://github.com/anthropics/claude-code' },
      { name: 'Example Projects', url: 'https://github.com/anthropics/claude-code-examples' },
      { name: 'MCP Servers Collection', url: 'https://github.com/modelcontextprotocol/servers' },
      { name: 'Community Plugins', url: 'https://github.com/topics/claude-code' },
    ]
  },
  {
    title: 'Learning Resources',
    icon: Video,
    links: [
      { name: 'Getting Started Video Tutorial', url: '#' },
      { name: 'Advanced Features Webinar', url: '#' },
      { name: 'Enterprise Deployment Guide', url: '#' },
      { name: 'Best Practices Workshop Recording', url: '#' },
    ]
  },
  {
    title: 'Community',
    icon: MessageCircle,
    links: [
      { name: 'Claude Code Discord', url: 'https://discord.gg/anthropic' },
      { name: 'GitHub Discussions', url: 'https://github.com/anthropics/claude-code/discussions' },
      { name: 'Stack Overflow Tag', url: 'https://stackoverflow.com/questions/tagged/claude-code' },
      { name: 'Reddit Community', url: 'https://reddit.com/r/ClaudeAI' },
    ]
  },
]

const downloadables = [
  {
    title: 'Workshop Slides',
    description: 'Complete presentation from the AWS Builder Loft workshop',
    icon: FileText,
    size: '12 MB',
    format: 'PDF'
  },
  {
    title: 'Quick Start Guide',
    description: 'Printable quick reference for Claude Code commands',
    icon: FileText,
    size: '2 MB',
    format: 'PDF'
  },
  {
    title: 'Sample Project Templates',
    description: 'Pre-configured projects with .claude.md files',
    icon: Github,
    size: '5 MB',
    format: 'ZIP'
  },
  {
    title: 'Best Practices Checklist',
    description: 'Comprehensive checklist for team adoption',
    icon: FileText,
    size: '1 MB',
    format: 'PDF'
  },
]

export default function Resources() {
  return (
    <section id="resources" className="section-padding bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Resources</h2>
          <p className="section-subtitle">
            Everything you need to continue learning and building
          </p>
        </div>

        {/* Resource Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {resourceCategories.map((category, index) => (
            <div key={index} className="glass-effect rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-aws-orange p-3 rounded-lg">
                  <category.icon className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold">{category.title}</h3>
              </div>
              <ul className="space-y-3">
                {category.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between group p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <span className="text-gray-700 dark:text-gray-300 group-hover:text-aws-orange transition-colors">
                        {link.name}
                      </span>
                      <ExternalLink
                        className="text-gray-400 group-hover:text-aws-orange transition-colors"
                        size={16}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Downloadable Materials */}
        <div>
          <h3 className="text-3xl font-bold mb-8 text-center">Downloadable Materials</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {downloadables.map((item, index) => (
              <div
                key={index}
                className="glass-effect rounded-xl p-6 card-hover cursor-pointer"
              >
                <div className="bg-gradient-to-br from-purple-gradient-from to-purple-gradient-to p-4 rounded-lg inline-flex mb-4">
                  <item.icon className="text-white" size={32} />
                </div>
                <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  {item.description}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>{item.format}</span>
                  <span>{item.size}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 glass-effect rounded-2xl p-8 md:p-12 text-center bg-gradient-to-r from-purple-gradient-from/10 to-purple-gradient-to/10 border-2 border-purple-gradient-from">
          <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Install Claude Code today and experience the world's best coding model
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://claude.com/claude-code"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-lg"
            >
              Download Claude Code
            </a>
            <a
              href="https://docs.claude.com/claude-code"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-lg"
            >
              Read the Docs
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
