'use client'

import { useState, ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AccordionItem {
  title: string
  content: ReactNode
}

interface AccordionSectionProps {
  items: AccordionItem[]
}

export default function AccordionSection({ items }: AccordionSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div
          key={index}
          className="glass-effect rounded-lg overflow-hidden"
        >
          <button
            onClick={() => toggleAccordion(index)}
            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
          >
            <span className="text-lg font-semibold text-gray-900 dark:text-white">
              {item.title}
            </span>
            <ChevronDown
              className={cn(
                'transition-transform duration-300',
                openIndex === index ? 'rotate-180' : ''
              )}
              size={20}
            />
          </button>

          <div
            className={cn(
              'overflow-hidden transition-all duration-300',
              openIndex === index ? 'max-h-[2000px]' : 'max-h-0'
            )}
          >
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
              <div className="text-gray-600 dark:text-gray-300">
                {item.content}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
