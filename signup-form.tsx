'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'
import { MathDecorations } from './math-decorations'

interface PricingProps {
  onCTAClick: () => void
}

export function Pricing({ onCTAClick }: PricingProps) {
  const satTopics = [
    'Geometry & Trigonometry',
    'Algebra',
    'Advanced Math',
    'Problem-Solving & Data Analysis',
  ]

  const satIncludes = [
    'Live weekly strategy session',
    'Full problem walkthroughs',
    'Access to practice problem library',
    'Recorded sessions for replay',
    'Email support from Arthur',
  ]

  const privateSubjects = [
    'Any College 100-200 Level Math',
    'SAT Math & ACT Math',
    'Algebra I & II',
    'Geometry & Precalculus',
    'Calculus I & II',
    'Elementary & Middle School Math',
    'Pre-Algebra',
  ]

  return (
    <section className="py-20 md:py-28 px-4 relative overflow-hidden">
      <MathDecorations />
      <div className="container max-w-5xl mx-auto relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-accent font-bold text-sm tracking-widest uppercase mb-3">
            Choose Your Path
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 text-balance">
            Two ways to work with Arthur
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl">
            Whether you want SAT-focused group sessions or one-on-one help for any math class, there&apos;s a fit for you.
          </p>
        </motion.div>

        {/* Two Cards */}
        <div className="grid md:grid-cols-2 gap-6 items-start">

          {/* Card 1: Weekly SAT Crash Course */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 h-full border-2 border-primary/40 hover:shadow-2xl transition-all duration-300">
              {/* Badge */}
              <span className="inline-block bg-primary text-primary-foreground text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-6">
                Most Popular
              </span>

              <h3 className="text-2xl font-bold text-foreground mb-3 text-balance">
                Weekly SAT Crash Course
              </h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Live, structured group sessions built to maximize your SAT Math score — fast.
              </p>

              {/* Topics */}
              <p className="text-xs font-bold tracking-widest uppercase text-foreground mb-3">
                Topics Rotate Weekly
              </p>
              <ul className="space-y-2 mb-8">
                {satTopics.map((topic) => (
                  <li key={topic} className="flex items-center gap-3 text-foreground">
                    <Check className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-sm">{topic}</span>
                  </li>
                ))}
              </ul>

              {/* Includes */}
              <p className="text-xs font-bold tracking-widest uppercase text-foreground mb-3">
                Every Session Includes
              </p>
              <ul className="space-y-2 mb-8">
                {satIncludes.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground">
                    <Check className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={onCTAClick}
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg py-6 text-base"
              >
                Join Now
              </Button>
            </Card>
          </motion.div>

          {/* Card 2: Private Math Lessons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="p-8 h-full border border-border hover:shadow-2xl transition-all duration-300">
              {/* Badge */}
              <span className="inline-block bg-accent/20 text-accent text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-6">
                Personalized
              </span>

              <h3 className="text-2xl font-bold text-foreground mb-3">
                Private Math Lessons
              </h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                One-on-one instruction for any math subject — from pre-algebra to college calculus.
              </p>

              {/* Subjects */}
              <p className="text-xs font-bold tracking-widest uppercase text-foreground mb-3">
                Available Subjects
              </p>
              <ul className="space-y-2 mb-8">
                {privateSubjects.map((subject) => (
                  <li key={subject} className="flex items-center gap-3 text-foreground">
                    <Check className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-sm">{subject}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={onCTAClick}
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg py-6 text-base"
              >
                Join Now
              </Button>
              <p className="text-center text-xs text-muted-foreground mt-4">
                Pricing discussed upon inquiry
              </p>
            </Card>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
