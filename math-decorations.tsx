'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Zap } from 'lucide-react'

interface HeroSectionProps {
  onCTAClick: () => void
}

export function HeroSection({ onCTAClick }: HeroSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="py-20 md:py-32 px-4 bg-gradient-to-br from-background via-background to-background relative overflow-hidden"
    >
      {/* Decorative element */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      
      {/* Decorative math symbols */}
      <div className="absolute top-10 left-5 math-symbol animate-float-symbols">+</div>
      <div className="absolute top-20 right-10 math-symbol animate-float-symbols" style={{ animationDelay: '0.5s' }}>−</div>
      <div className="absolute bottom-20 left-20 math-symbol animate-float-symbols" style={{ animationDelay: '1s' }}>×</div>
      <div className="absolute bottom-32 right-5 math-symbol animate-float-symbols" style={{ animationDelay: '1.5s' }}>÷</div>
      
      {/* Flowing numbers - flowing horizontally */}
      <div className="absolute top-32 left-0 text-sm font-mono text-primary/20 animate-drift-numbers whitespace-nowrap pointer-events-none">
        123 456 789 100 200 300 400 500 600 700 800 900
      </div>
      <div className="absolute bottom-40 left-0 text-sm font-mono text-primary/15 animate-drift-numbers whitespace-nowrap pointer-events-none" style={{ animationDelay: '2s' }}>
        2 + 3 = 5 | 7 × 8 = 56 | 100 ÷ 10 = 10 | 15 - 9 = 6
      </div>

      <div className="container max-w-4xl mx-auto relative z-10">
        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center justify-center mb-8 gap-2 text-sm font-medium text-primary"
        >
          <Zap className="w-4 h-4 text-accent" />
          Perfect SAT Math Score · 3+ Years Teaching Experience
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-4xl md:text-6xl font-bold text-center mb-6 text-foreground leading-tight"
        >
          Improve Your SAT Math Score in Weeks, Not Months
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg md:text-xl text-center text-muted-foreground mb-8 max-w-2xl mx-auto"
        >
          Join our weekly crash course for proven strategies, live sessions, and real improvement
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button
            onClick={onCTAClick}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all w-full sm:w-auto"
          >
            Join the Weekly Crash Course
          </Button>
          <Button
            onClick={onCTAClick}
            size="lg"
            variant="outline"
            className="border-2 border-primary text-primary bg-transparent hover:bg-primary/5 font-bold rounded-full px-8 py-6 text-lg transition-all w-full sm:w-auto"
          >
            Explore Private Lessons
          </Button>
        </motion.div>
      </div>
    </motion.section>
  )
}
