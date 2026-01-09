'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function TrustBadges() {
  const badges = [
    '100% Bangla Support',
    'Local Business Expert',
    'Fast Delivery',
  ]

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className="max-w-6xl mx-auto px-4 py-12"
    >
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
        {badges.map((badge, index) => (
          <motion.div
            key={badge}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex items-center gap-2 text-white/80"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
              <Check className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm md:text-base">{badge}</span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
