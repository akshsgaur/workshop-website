'use client'

import { Github, Twitter, Linkedin, Mail, ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-aws-dark text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 text-gradient">
              Claude Code Workshop
            </h3>
            <p className="text-gray-300 mb-4">
              Comprehensive documentation and learnings from the Claude Code & Sonnet 4.5 workshop at AWS Builder Loft, San Francisco.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com/anthropics"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://twitter.com/anthropicai"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://linkedin.com/company/anthropic"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:workshop@anthropic.com"
                className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#overview" className="text-gray-300 hover:text-aws-orange transition-colors">
                  Event Overview
                </a>
              </li>
              <li>
                <a href="#evolution" className="text-gray-300 hover:text-aws-orange transition-colors">
                  Model Evolution
                </a>
              </li>
              <li>
                <a href="#features" className="text-gray-300 hover:text-aws-orange transition-colors">
                  Core Features
                </a>
              </li>
              <li>
                <a href="#bedrock" className="text-gray-300 hover:text-aws-orange transition-colors">
                  Bedrock Integration
                </a>
              </li>
              <li>
                <a href="#tutorial" className="text-gray-300 hover:text-aws-orange transition-colors">
                  Tutorial
                </a>
              </li>
              <li>
                <a href="#resources" className="text-gray-300 hover:text-aws-orange transition-colors">
                  Resources
                </a>
              </li>
            </ul>
          </div>

          {/* Speakers */}
          <div>
            <h4 className="font-bold mb-4">Featured Speakers</h4>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>Shardul Vaidya</li>
              <li>Tobias Harrison-Noonan</li>
              <li>Bala Krishnamoorthy</li>
              <li>James Bland</li>
              <li>Bill Snyder</li>
              <li>Amit Agrawal</li>
              <li>Alden Butzke</li>
            </ul>
            <div className="mt-6">
              <h4 className="font-bold mb-2">Event Details</h4>
              <p className="text-gray-300 text-sm">
                AWS Builder Loft<br />
                San Francisco, CA<br />
                October 16, 2025
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-sm text-center md:text-left">
            <p>© 2025 Anthropic, PBC. All rights reserved.</p>
            <p className="mt-1">
              Powered by{' '}
              <a
                href="https://claude.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-aws-orange hover:underline"
              >
                Claude Sonnet 4.5
              </a>
              {' '}and hosted on{' '}
              <a
                href="https://vercel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-aws-orange hover:underline"
              >
                Vercel
              </a>
            </p>
          </div>

          {/* Logos */}
          <div className="flex items-center gap-6">
            <div className="text-gray-400 text-sm">In partnership with</div>
            <div className="flex items-center gap-4">
              <div className="bg-white px-4 py-2 rounded">
                <span className="text-aws-dark font-bold">AWS</span>
              </div>
              <div className="bg-white px-4 py-2 rounded">
                <span className="text-aws-dark font-bold">Anthropic</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-4 bg-aws-orange text-white rounded-full shadow-lg hover:bg-opacity-90 transition-all duration-300 hover:scale-110 z-40"
        aria-label="Back to top"
      >
        <ArrowUp size={24} />
      </button>
    </footer>
  )
}
