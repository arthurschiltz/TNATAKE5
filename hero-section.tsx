'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface FinalCTAProps {
  onCTAClick: () => void
}

export function FinalCTA({ onCTAClick }: FinalCTAProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-16 md:py-24 px-4 bg-gradient-to-r from-primary/5 via-background to-accent/5"
    >
      <div className="container max-w-3xl mx-auto text-center">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-foreground mb-6"
        >
          Your SAT Math Score Can Change This Month
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto"
        >
          Hundreds of students have already transformed their scores with Top Number Academy. 
          You could be next. Join the crash course and start seeing results this week.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Button
            onClick={onCTAClick}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
          >
            Join the Weekly SAT Crash Course Now
          </Button>
        </motion.div>

        {/* Urgency Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-sm text-accent font-medium mt-6"
        >
          ⭐ Limited spots available - early bird pricing ends soon
        </motion.p>
      </div>
    </motion.section>
  )
}
