'use client'

import { ArrowRight, Calendar, MapPin, TrendingUp, Code, Zap } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-gradient-from via-purple-gradient-to to-aws-dark">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
        {/* Main Title */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-up">
          Claude Code & Sonnet 4.5
          <br />
          <span className="text-aws-orange">Workshop</span>
        </h1>

        {/* Subtitle */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-white/90 text-lg md:text-xl mb-8">
          <div className="flex items-center gap-2">
            <MapPin size={20} />
            <span>AWS Builder Loft, San Francisco</span>
          </div>
          <span className="hidden md:inline">•</span>
          <div className="flex items-center gap-2">
            <Calendar size={20} />
            <span>October 16, 2025</span>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto">
          Discover the world's best coding model and enterprise-grade AI development with Claude Code
        </p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
          <div className="glass-effect rounded-xl p-6 backdrop-blur-lg bg-white/10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <TrendingUp className="text-aws-orange" size={24} />
              <div className="text-4xl font-bold text-white">77%</div>
            </div>
            <div className="text-white/80">SWE-bench Score</div>
          </div>

          <div className="glass-effect rounded-xl p-6 backdrop-blur-lg bg-white/10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Code className="text-aws-orange" size={24} />
              <div className="text-4xl font-bold text-white">10K</div>
            </div>
            <div className="text-white/80">Lines in 5 Hours</div>
          </div>

          <div className="glass-effect rounded-xl p-6 backdrop-blur-lg bg-white/10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Zap className="text-aws-orange" size={24} />
              <div className="text-4xl font-bold text-white">#1</div>
            </div>
            <div className="text-white/80">Coding Model Worldwide</div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#overview"
            className="btn-primary inline-flex items-center justify-center gap-2 text-lg"
          >
            View Workshop Content
            <ArrowRight size={20} />
          </a>
          <a
            href="https://claude.com/claude-code"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-white/10 backdrop-blur-lg text-white font-semibold rounded-lg shadow-md hover:bg-white/20 transition-all duration-300 border border-white/20"
          >
            Get Started with Claude Code
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/60 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
