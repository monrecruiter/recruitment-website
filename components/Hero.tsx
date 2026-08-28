'use client'

import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import Link from 'next/link'

const Hero = () => {
  const { t } = useTranslation()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  const textVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-primary via-secondary to-primary flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Effects */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-20 right-20 w-72 h-72 bg-accent/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute bottom-20 left-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-4 z-10 text-center"
      >
        {/* Main Title with 3D Effect */}
        <motion.div
          variants={itemVariants}
          className="mb-6 perspective"
        >
          <motion.h1
            className="text-6xl md:text-7xl font-bold mb-4 text-gradient-animate"
            style={{
              perspective: '1000px',
            }}
            whileHover={{
              rotateX: 5,
              rotateY: -5,
            }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            MON RECRUITER
          </motion.h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-light mb-8 font-light"
        >
          {t('home.subtitle')}
        </motion.p>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-lg text-light/80 mb-12 max-w-2xl mx-auto"
        >
          Bienvenue à Paris | Welcome to Paris
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.div
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(46, 95, 138, 0.8)' }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="/jobs"
              className="px-8 py-4 bg-accent text-white font-bold rounded-lg hover:bg-accent/80 transition inline-block glow-effect"
            >
              {t('home.cta')}
            </Link>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 255, 255, 0.3)' }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="/contact"
              className="px-8 py-4 border-2 border-accent text-accent font-bold rounded-lg hover:bg-accent hover:text-white transition inline-block"
            >
              Contact
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
