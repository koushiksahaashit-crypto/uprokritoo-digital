'use client'

import { motion } from 'framer-motion'
import TiltCard from './TiltCard'

export default function Products() {
  const products = [
    {
      title: 'Uprokritoo Manager',
      description: 'Inventory System for Arats',
      link: 'https://uprokritoo-arat-erp-demo.vercel.app/',
    },
    {
      title: 'Dokan Bio',
      description: 'Digital Showroom for Shops',
      link: 'https://dokan-bio-mvp.vercel.app/',
    },
  ]

  return (
    <section id="work" className="max-w-6xl mx-auto px-4 py-20 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 sm:mb-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          Our Products
        </h2>
        <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
        {products.map((product, index) => (
          <TiltCard
            key={product.title}
            title={product.title}
            description={product.description}
            link={product.link}
            delay={index * 0.2}
          />
        ))}
      </div>
    </section>
  )
}
