'use client'

import { Clock, Users, Target, Linkedin } from 'lucide-react'
import Timeline from './Timeline'

const scheduleItems = [
  {
    time: '9:30 AM',
    title: 'Doors Open',
    description: 'Coffee and conversations'
  },
  {
    time: '10:00 AM',
    title: 'Welcome',
    description: 'Introductions, kickoff, goals for the day'
  },
  {
    time: '10:15 AM',
    title: 'Claude Code on Amazon Bedrock',
    description: 'Overview of Claude Code • Sonnet 4.5 - the world\'s best coding model • Claude Code on Bedrock - Enterprise authentication and observability'
  },
  {
    time: '11:00 AM',
    title: 'Hands On Workshop',
    description: 'Get hands-on with Claude Code on Amazon Bedrock on your own dedicated AWS account all accompanied with expert support from Amazon Bedrock and Anthropic teams'
  },
  {
    time: '12:00 PM',
    title: 'Working Lunch',
    description: 'Pizza • Keep coding!'
  },
  {
    time: '1:30 PM',
    title: 'Wrap Up',
    description: 'Wrap up, share learnings, what\'s next'
  },
]

const speakers = [
  {
    name: 'Shardul Vaidya',
    role: 'AWS Solution Architect',
    linkedin: 'https://www.linkedin.com/in/shardul-vaidya/'
  },
  {
    name: 'Tobias Harrison-Noonan',
    role: 'Anthropic Applied AI Engineer',
    linkedin: 'https://www.linkedin.com/in/tobiashn/'
  },
  {
    name: 'Bala Krishnamoorthy',
    role: 'AWS Bedrock Solution Architect',
    linkedin: 'https://www.linkedin.com/in/balakrishnamoorthy/'
  },
  {
    name: 'James Bland',
    role: 'AWS Solution Architect',
    linkedin: 'https://www.linkedin.com/in/jamesbland123/'
  },
  {
    name: 'Bill Snyder',
    role: 'AWS Solution Architect',
    linkedin: 'https://www.linkedin.com/in/bill-snyder-654b3b3/'
  },
  {
    name: 'Amit Agrawal',
    role: 'AWS Bedrock GTM',
    linkedin: 'https://www.linkedin.com/in/agrawalamitkumar/'
  },
  {
    name: 'Alden Butzke',
    role: 'AWS Bedrock GTM',
    linkedin: 'https://www.linkedin.com/in/aldenjbutzke/'
  },
]

const objectives = [
  'Understand Claude Sonnet 4.5\'s breakthrough capabilities in coding',
  'Master Claude Code\'s agentic architecture and local execution',
  'Learn enterprise deployment strategies with Amazon Bedrock',
  'Gain hands-on experience with beginner to advanced features',
  'Discover best practices from real-world customer success stories',
]

export default function EventOverview() {
  return (
    <section id="overview" className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Event Overview</h2>
          <p className="section-subtitle">
            A comprehensive deep dive into the future of AI-assisted development
          </p>
        </div>

        {/* Quick Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="glass-effect rounded-xl p-6 text-center">
            <Clock className="mx-auto mb-4 text-aws-orange" size={40} />
            <h3 className="text-2xl font-bold mb-2">4 Hours</h3>
            <p className="text-gray-600 dark:text-gray-300">Half-day intensive workshop</p>
          </div>

          <div className="glass-effect rounded-xl p-6 text-center">
            <Users className="mx-auto mb-4 text-aws-orange" size={40} />
            <h3 className="text-2xl font-bold mb-2">50+ Attendees</h3>
            <p className="text-gray-600 dark:text-gray-300">Developers and AI enthusiasts</p>
          </div>

          <div className="glass-effect rounded-xl p-6 text-center">
            <Target className="mx-auto mb-4 text-aws-orange" size={40} />
            <h3 className="text-2xl font-bold mb-2">Hands-On</h3>
            <p className="text-gray-600 dark:text-gray-300">Interactive coding sessions</p>
          </div>
        </div>

        {/* Schedule Timeline */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold mb-8 text-center">Workshop Schedule</h3>
          <Timeline items={scheduleItems} />
        </div>

        {/* Speakers */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold mb-8 text-center">Featured Speakers</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {speakers.map((speaker, index) => (
              <div key={index} className="glass-effect rounded-xl p-6 text-center card-hover">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-gradient-from to-purple-gradient-to rounded-full mx-auto mb-4 flex items-center justify-center text-white text-lg font-bold">
                  {speaker.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h4 className="text-lg font-bold mb-2">{speaker.name}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{speaker.role}</p>
                <a
                  href={speaker.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Workshop Objectives */}
        <div className="glass-effect rounded-xl p-8">
          <h3 className="text-3xl font-bold mb-6 text-center">Learning Objectives</h3>
          <ul className="space-y-4">
            {objectives.map((objective, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-aws-orange rounded-full flex items-center justify-center text-white text-sm font-bold mt-0.5">
                  {index + 1}
                </div>
                <span className="text-lg text-gray-700 dark:text-gray-300">{objective}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
