'use client'

import { motion } from 'framer-motion'

export function MathDecorations() {
  const symbols = ['+', '−', '×', '÷']
  
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Top left cluster */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={`top-left-${i}`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.12 }}
          viewport={{ once: true }}
          className="absolute text-2xl font-bold text-primary"
          style={{
            top: `${10 + i * 15}%`,
            left: `${5 + i * 8}%`,
          }}
        >
          {symbols[i % symbols.length]}
        </motion.div>
      ))}
      
      {/* Top right cluster */}
      {[0, 1].map((i) => (
        <motion.div
          key={`top-right-${i}`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.12 }}
          viewport={{ once: true }}
          className="absolute text-2xl font-bold text-primary"
          style={{
            top: `${15 + i * 20}%`,
            right: `${10 + i * 12}%`,
          }}
        >
          {symbols[(i + 2) % symbols.length]}
        </motion.div>
      ))}
      
      {/* Bottom left cluster */}
      {[0, 1].map((i) => (
        <motion.div
          key={`bottom-left-${i}`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.12 }}
          viewport={{ once: true }}
          className="absolute text-2xl font-bold text-primary"
          style={{
            bottom: `${20 + i * 15}%`,
            left: `${15 + i * 10}%`,
          }}
        >
          {symbols[(i + 1) % symbols.length]}
        </motion.div>
      ))}
    </div>
  )
}
