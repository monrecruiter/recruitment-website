'use client'

import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

export default function Home() {
  const { t } = useTranslation()

  const features = [
    { title: t('home.features.internship'), icon: '🎓' },
    { title: t('home.features.recruitment'), icon: '👔' },
    { title: t('home.features.talent'), icon: '⭐' },
  ]

  return (
    <main>
      <Header />
      <Hero />

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-secondary to-primary">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-16 text-gradient-animate"
          >
            Nos Services
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{
                  rotateY: 10,
                  rotateX: -5,
                  scale: 1.05,
                }}
                className="p-8 bg-primary/50 backdrop-blur rounded-lg border border-accent/30 glow-effect cursor-pointer"
                style={{ perspective: '1000px' }}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-light/70">
                  Découvrez nos solutions innovantes pour trouver les meilleurs talents et opportunités.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
