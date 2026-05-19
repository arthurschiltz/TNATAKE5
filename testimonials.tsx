'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { BookOpen } from 'lucide-react'

interface PrivateLessonsPromoProps {
  onCTAClick: () => void
}

export function PrivateLessonsPromo({ onCTAClick }: PrivateLessonsPromoProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-20 md:py-28 px-4 bg-gradient-to-br from-accent/5 via-background to-background relative overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="container max-w-4xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <BookOpen className="w-12 h-12 text-accent mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight text-balance">
              Need Help with Other Math Subjects?
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              From Algebra to Calculus, Pre-Algebra to college coursework—get personalized one-on-one instruction tailored to your learning style and pace.
            </p>
            <p className="text-base text-muted-foreground mb-8 font-semibold">
              Whether you're struggling with fundamentals or mastering advanced topics, I&apos;m here to help.
            </p>
            <Button
              onClick={onCTAClick}
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold rounded-lg px-8 py-6 text-base"
            >
              Explore Private Lessons
            </Button>
          </motion.div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="bg-primary/10 border-2 border-primary/30 rounded-2xl p-8 relative">
              <div className="space-y-4">
                <div className="h-3 bg-primary/20 rounded w-full" />
                <div className="h-3 bg-primary/20 rounded w-5/6" />
                <div className="h-3 bg-primary/20 rounded w-4/5" />
              </div>
              <div className="mt-6 space-y-3">
                <p className="text-sm font-bold text-foreground">Subjects Covered:</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-2 bg-accent/40 rounded w-full" />
                  <div className="h-2 bg-accent/40 rounded w-full" />
                  <div className="h-2 bg-accent/40 rounded w-full" />
                  <div className="h-2 bg-accent/40 rounded w-full" />
                  <div className="h-2 bg-accent/40 rounded w-5/6" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
