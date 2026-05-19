'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'

export function About() {
  return (
    <section className="py-20 md:py-28 px-4">
      <div className="container max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="overflow-hidden border-2 border-primary/20 shadow-xl">
              <div className="aspect-[3/4] relative">
                <img
                  src="/instructor-photo.jpg"
                  alt="Arthur Schiltz - Top Number Academy Math Instructor"
                  className="w-full h-full object-cover object-top"
                />
                {/* Subtle name badge at bottom */}
                <div className="absolute bottom-0 left-0 right-0 bg-primary/90 backdrop-blur-sm px-4 py-3">
                  <p className="text-primary-foreground font-playfair font-bold italic text-lg">Arthur Schiltz</p>
                  <p className="text-primary-foreground/80 text-sm">Founder, Top Number Academy</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Meet Your Instructor
              </h2>
              <div className="h-1 w-16 bg-accent rounded-full mb-6" />
            </div>

            <div className="space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I&apos;m Arthur Schiltz, an Indiana University math major with 3 years of dedicated teaching experience. I scored a perfect 800 on the SAT Math section and have made it my mission to help students just like you master mathematics across all levels.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                My expertise spans a wide range of mathematics, from foundational concepts to advanced material. I&apos;ve worked with hundreds of students to build their confidence and skills, whether they&apos;re preparing for standardized tests or mastering college-level coursework.
              </p>

              <div className="pt-4">
                <h3 className="font-bold text-foreground mb-3">Teaching Expertise:</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    Calculus I & II
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    Precalculus
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    Algebra I & II
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    Geometry
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    Finite Math
                  </li>
                </ul>
              </div>

              <div className="pt-4">
                <h3 className="font-bold text-foreground mb-3">Credentials:</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    Indiana University Math Major
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    Perfect SAT Math Score (800/800)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    3 Years of Direct Student Instruction
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
