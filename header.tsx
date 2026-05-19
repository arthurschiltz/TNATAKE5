'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Users, FileText, Lightbulb, Clock } from 'lucide-react'

const benefits = [
  {
    icon: Users,
    title: 'Live Weekly Sessions',
    description: 'Join interactive sessions every week with real-time Q&A'
  },
  {
    icon: Lightbulb,
    title: 'Proven Strategies',
    description: 'Learn time-saving techniques that work on test day'
  },
  {
    icon: FileText,
    title: 'Practice Problems',
    description: 'Access curated problems with detailed walkthroughs'
  },
  {
    icon: Clock,
    title: 'Flexible Schedule',
    description: 'Recorded sessions available for replay anytime'
  }
]

export function Benefits() {
  return (
    <section className="py-20 md:py-28 px-4 bg-card/50">
      <div className="container max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What You Get
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to master SAT math
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-lg transition-all duration-300 hover:border-accent/50 flex gap-4">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0"
                  >
                    <Icon className="w-6 h-6 text-accent" />
                  </motion.div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
