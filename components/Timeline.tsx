'use client'

interface TimelineItem {
  title: string
  description: string
  time?: string
}

interface TimelineProps {
  items: TimelineItem[]
}

export default function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative">
      {/* Vertical Line */}
      <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-aws-orange to-purple-gradient-to" />

      <div className="space-y-12">
        {items.map((item, index) => (
          <div
            key={index}
            className={`relative flex items-center ${
              index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            }`}
          >
            {/* Timeline Dot */}
            <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-aws-orange rounded-full border-4 border-white dark:border-gray-900 transform -translate-x-1/2 z-10" />

            {/* Content */}
            <div
              className={`w-full md:w-1/2 ${
                index % 2 === 0 ? 'md:pr-12 pl-16' : 'md:pl-12 pl-16'
              }`}
            >
              <div className="glass-effect rounded-lg p-6 card-hover">
                {item.time && (
                  <div className="text-sm text-aws-orange font-semibold mb-2">
                    {item.time}
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
