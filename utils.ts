'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Target, Brain, TrendingUp, Award } from 'lucide-react'

const features = [
  {
    icon: Target,
    title: 'Targeted Strategy',
    description: 'Focus on SAT math patterns that appear most frequently'
  },
  {
    icon: Brain,
    title: 'Proven Techniques',
    description: 'Learn battle-tested strategies from a perfect scorer'
  },
  {
    icon: TrendingUp,
    title: 'Learn From Anywhere',
    description: 'Click the Zoom link and learn from the comfort of your own home'
  },
  {
    icon: Award,
    title: 'Expert Guidance',
    description: 'Get personalized feedback on practice problems'
  }
]

export function ValueSection() {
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
            Why Choose Top Number Academy?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We combine expert instruction with proven SAT math strategies
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-lg transition-all duration-300 hover:border-accent/50">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-4"
                  >
                    <Icon className="w-6 h-6 text-accent" />
                  </motion.div>
                  <h3 className="font-bold text-lg text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
