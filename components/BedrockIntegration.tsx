'use client'

import { Shield, Lock, Zap, DollarSign, Globe, TrendingUp, Settings } from 'lucide-react'
import CodeBlock from './CodeBlock'

const benefits = [
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Built-in compliance, data encryption, and SOC 2 certification'
  },
  {
    icon: Lock,
    title: 'Data Privacy',
    description: 'Your data never trains models - complete isolation and control'
  },
  {
    icon: Zap,
    title: 'Scalability',
    description: 'Auto-scaling infrastructure handles any workload size'
  },
  {
    icon: DollarSign,
    title: 'Cost Effective',
    description: 'Pay only for what you use with transparent pricing'
  },
  {
    icon: Globe,
    title: 'Global Availability',
    description: 'Deploy across multiple AWS regions worldwide'
  },
  {
    icon: TrendingUp,
    title: 'Easy Integration',
    description: 'Simple APIs and SDKs for quick deployment'
  },
]

export default function BedrockIntegration() {
  return (
    <section id="bedrock" className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Amazon Bedrock Integration</h2>
          <p className="section-subtitle">
            Enterprise-grade AI deployment with security and scale
          </p>
        </div>

        {/* Model Setup Guide */}
        <div className="glass-effect rounded-2xl p-8 md:p-12 mb-16 border-2 border-aws-orange">
          <div className="flex items-center gap-3 mb-6">
            <Settings className="text-aws-orange" size={32} />
            <h3 className="text-3xl font-bold">Amazon Bedrock Model Setup</h3>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-xl font-bold mb-3">Configure Model Access</h4>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                If you are running this workshop in an AWS event, an account will be provisioned for you. To get started, access the AWS Console.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500">
                <h5 className="font-bold mb-2">Step 1: Access Amazon Bedrock</h5>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  On AWS Console, search <strong>Amazon Bedrock</strong> in the AWS console search bar.
                </p>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500">
                <h5 className="font-bold mb-2">Step 2: Navigate to Model Access</h5>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Scroll to the bottom of the navigation menu on the left, click on <strong>Model Access</strong>.
                </p>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500">
                <h5 className="font-bold mb-2">Step 3: Enable Specific Models</h5>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                  On Model access screen, click on top right button <strong>"Enable specific models"</strong>.
                </p>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500">
                <h5 className="font-bold mb-2">Step 4: Select Claude Models</h5>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                  On the model access screen, select only the following models:
                </p>
                <div className="bg-white dark:bg-gray-800 rounded p-3 mt-2">
                  <p className="font-bold text-sm mb-2">Anthropic Models:</p>
                  <ul className="space-y-1 text-sm">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Claude 3.5 Haiku</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Claude Sonnet 4</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Claude Opus 4.1</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border-l-4 border-blue-500">
                <h5 className="font-bold mb-2">Step 5: Submit Request</h5>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Click on <strong>"Next"</strong> button followed by <strong>"Submit"</strong> on the following screen.
                </p>
              </div>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 mt-6">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                ✓ Once submitted, model access will be granted within a few moments and you'll be ready to use Claude Code with Amazon Bedrock!
              </p>
            </div>
          </div>
        </div>

        {/* Why Bedrock */}
        <div className="glass-effect rounded-2xl p-8 md:p-12 mb-16">
          <h3 className="text-3xl font-bold mb-8 text-center">Why Amazon Bedrock?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="bg-aws-orange p-4 rounded-lg mb-4">
                  <benefit.icon className="text-white" size={32} />
                </div>
                <h4 className="text-xl font-bold mb-2">{benefit.title}</h4>
                <p className="text-gray-600 dark:text-gray-300">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Challenge vs Solution */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold mb-8 text-center">Enterprise Challenge → Bedrock Solution</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-effect rounded-xl p-8 border-l-4 border-red-500">
              <h4 className="text-2xl font-bold mb-6 text-red-600 dark:text-red-400">
                Common Challenges
              </h4>
              <ul className="space-y-4 text-gray-600 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 text-xl">✗</span>
                  <span>Data leaves company infrastructure</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 text-xl">✗</span>
                  <span>Compliance and regulatory concerns</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 text-xl">✗</span>
                  <span>Unpredictable costs and scaling issues</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 text-xl">✗</span>
                  <span>Complex integration requirements</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 text-xl">✗</span>
                  <span>Limited model customization</span>
                </li>
              </ul>
            </div>

            <div className="glass-effect rounded-xl p-8 border-l-4 border-green-500">
              <h4 className="text-2xl font-bold mb-6 text-green-600 dark:text-green-400">
                Bedrock Solutions
              </h4>
              <ul className="space-y-4 text-gray-600 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Data stays within your AWS VPC</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>SOC 2, HIPAA, GDPR compliant out of the box</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Transparent pay-per-token pricing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Simple API calls, works with existing AWS tools</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Fine-tuning and model customization available</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Customer Success Story */}
        <div className="bg-gradient-to-r from-purple-gradient-from to-purple-gradient-to rounded-2xl p-8 md:p-12 text-white">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-4">
              <TrendingUp size={20} />
              <span className="font-bold">Success Story</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Australian Startup Saves 60% on AI Costs
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">60%</div>
              <div className="text-sm opacity-90">Cost Reduction</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">3x</div>
              <div className="text-sm opacity-90">Faster Deployment</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-sm opacity-90">Compliance Met</div>
            </div>
          </div>

          <p className="text-lg text-white/90 text-center max-w-3xl mx-auto">
            A fintech startup migrated from a third-party API to Amazon Bedrock, achieving 60% cost savings while meeting strict financial regulatory requirements. They now process 10M+ requests monthly with zero compliance issues.
          </p>
        </div>

        {/* Pricing Highlight */}
        <div className="mt-16 glass-effect rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Transparent Pricing</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            Pay only for tokens processed with no hidden fees. Volume discounts available for enterprise customers.
          </p>
          <div className="inline-flex items-center gap-4 bg-aws-orange/10 px-6 py-4 rounded-lg">
            <DollarSign className="text-aws-orange" size={32} />
            <div className="text-left">
              <div className="text-2xl font-bold">$3 per million tokens</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Input • $15 per million tokens output</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
