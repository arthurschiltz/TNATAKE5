'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah M.',
    improvement: '+120 Points',
    grade: 'Junior',
    text: "Arthur has strategies that completely changed how I approach SAT math. The weekly sessions kept me accountable and motivated. Best investment I made!"
  },
  {
    name: 'James L.',
    improvement: '+95 Points',
    grade: 'Senior',
    text: "Clear explanations, practice problems that actually prepare you, and a teacher who genuinely cares. Couldn't recommend this more."
  },
  {
    name: 'Maya P.',
    improvement: '+140 Points',
    grade: 'Junior',
    text: 'I went from struggling with geometry to getting 95% of those problems right. The step-by-step approach really works!'
  },
  {
    name: 'David T.',
    improvement: '+110 Points',
    grade: 'Senior',
    text: 'This crash course gives you exactly what you need without any fluff. Worth every penny for the score boost I got.'
  }
]

export function Testimonials() {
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
            Student Success Stories
          </h2>
          <p className="text-muted-foreground text-lg">
            Real improvements from students like you
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-all duration-300 hover:border-accent/50 flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-muted-foreground mb-6 flex-grow">
                  "{testimonial.text}"
                </p>

                {/* Author Info */}
                <div className="border-t border-border pt-4">
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">{testimonial.grade}</span>
                    <span className="text-sm font-bold text-accent">{testimonial.improvement}</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
