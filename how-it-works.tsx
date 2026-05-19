'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface HeaderProps {
  onCTAClick: () => void
}

export function Header({ onCTAClick }: HeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border"
    >
      <div className="container flex h-16 items-center justify-between px-4 mx-auto">
        {/* Logo with dark blue background */}
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-12 h-12 rounded-lg bg-gradient-to-br from-[#1e3a5f] to-[#0f1f3d] text-white flex items-center justify-center font-bold text-xl shadow-lg border border-[#2a4a7f] overflow-hidden group"
          >
            {/* Decorative background animation */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-white transition-opacity duration-300" />
            
            {/* Math symbols in background */}
            <span className="absolute text-[#3a5a8f] opacity-30 text-xs top-1 left-1">+</span>
            <span className="absolute text-[#3a5a8f] opacity-30 text-xs bottom-1 right-2">×</span>
            
            {/* TNA in Cormorant Garamond italic */}
            <span className="relative font-playfair text-white font-bold italic text-xl">TNA</span>
          </motion.div>
          
          <span className="font-playfair font-bold text-xl text-primary italic hidden sm:inline">
            Top Number Academy
          </span>
        </div>

        {/* CTA Button */}
        <Button
          onClick={onCTAClick}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg px-6 py-2"
        >
          Join Now
        </Button>
      </div>
    </motion.header>
  )
}
