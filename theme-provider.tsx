'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export function SignupForm() {
  const googleFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSfwGaOjs_Ij6AuBGzHj13gBSj6izz5mUezGpYcT6rnuh2dMHg/viewform?usp=header'

  const handleJoinClick = () => {
    window.open(googleFormUrl, '_blank')
  }

  return (
    <motion.section
      id="signup"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-20 md:py-28 px-4 bg-card/50 scroll-mt-20"
    >
      <div className="container max-w-2xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Elevate Your Math Skills?
          </h2>
          <p className="text-muted-foreground text-lg">
            Join Top Number Academy and start your journey to math mastery
          </p>
        </motion.div>

        {/* Join Button Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <Card className="p-8 border-2 border-primary/20 hover:border-primary/40 transition-colors max-w-md w-full">
            <div className="text-center space-y-6">
              {/* TNA Logo */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex justify-center mb-2"
              >
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#1e3a5f] to-[#0f1f3d] text-white flex items-center justify-center font-bold text-xl shadow-lg border border-[#2a4a7f]">
                  <span className="font-playfair text-white font-bold italic">TNA</span>
                </div>
              </motion.div>

              <p className="text-muted-foreground text-base">
                Click below to join Top Number Academy and get started with either our weekly SAT crash course or private math lessons.
              </p>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  onClick={handleJoinClick}
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg py-6 text-lg"
                >
                  Join Top Number Academy Now
                </Button>
              </motion.div>

              <p className="text-center text-xs text-muted-foreground">
                You&apos;ll be taken to our enrollment form where you can select your preferred learning option.
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.section>
  )
}
