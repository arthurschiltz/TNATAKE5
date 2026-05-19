'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { LogIn, BookOpen, TrendingUp } from 'lucide-react'

const steps = [
  {
    icon: LogIn,
    title: 'Join',
    description: 'Sign up for the weekly crash course'
  },
  {
    icon: BookOpen,
    title: 'Attend',
    description: 'Participate in live strategy Zoom sessions'
  },
  {
    icon: TrendingUp,
    title: 'Improve',
    description: 'See your score increase week over week'
  }
]

export function HowItWorks() {
  return (
    <section className="py-20 md:py-28 px-4">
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
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg">
            Three simple steps to SAT math success
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector Lines */}
          <div className="hidden md:block absolute top-1/3 left-1/3 right-1/3 h-1 bg-gradient-to-r from-accent/20 to-accent/20 -z-10" />

          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="flex flex-col items-center text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex items-center justify-center mb-6 shadow-lg"
                >
                  <Icon className="w-8 h-8" />
                </motion.div>

                <h3 className="font-bold text-xl text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>

                {/* Step Number Badge */}
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-accent-foreground text-sm font-bold flex items-center justify-center" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
