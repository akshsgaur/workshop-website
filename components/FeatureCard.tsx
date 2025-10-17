'use client'

import { ReactNode } from 'react'
import { LucideIcon } from 'lucide-react'

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  gradient?: boolean
}

export default function FeatureCard({ icon: Icon, title, description, gradient = false }: FeatureCardProps) {
  return (
    <div className="glass-effect rounded-xl p-6 card-hover">
      <div
        className={`inline-flex p-3 rounded-lg mb-4 ${
          gradient
            ? 'bg-gradient-to-br from-purple-gradient-from to-purple-gradient-to'
            : 'bg-aws-orange'
        }`}
      >
        <Icon className="text-white" size={24} />
      </div>
      <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
        {description}
      </p>
    </div>
  )
}
