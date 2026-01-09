'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[95%] max-w-6xl"
    >
      <div className="glass rounded-full px-4 md:px-8 py-4 flex items-center justify-between backdrop-blur-xl">
        <Link href="/" className="text-xl md:text-2xl font-bold text-white">
          Uprokritoo
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#work"
            className="text-white/80 hover:text-white transition-colors duration-300"
          >
            Work
          </Link>
          <Link
            href="#services"
            className="text-white/80 hover:text-white transition-colors duration-300"
          >
            Services
          </Link>
          <Link
            href="#contact"
            className="text-white/80 hover:text-white transition-colors duration-300"
          >
            Contact
          </Link>
        </div>
        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mt-4 glass rounded-2xl p-6 backdrop-blur-xl"
          >
            <div className="flex flex-col gap-4">
              <Link
                href="#work"
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/80 hover:text-white transition-colors duration-300 py-2"
              >
                Work
              </Link>
              <Link
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/80 hover:text-white transition-colors duration-300 py-2"
              >
                Services
              </Link>
              <Link
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/80 hover:text-white transition-colors duration-300 py-2"
              >
                Contact
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
