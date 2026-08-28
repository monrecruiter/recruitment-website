'use client'

import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import Link from 'next/link'

const Footer = () => {
  const { t } = useTranslation()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-primary border-t border-accent/20 py-12"
    >
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8"
        >
          {/* Company Info */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-4 text-accent">{t('footer.company')}</h3>
            <p className="text-light/70 text-sm leading-relaxed">
              {t('footer.address')}
            </p>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold mb-4 text-white">Contact</h4>
            <ul className="space-y-2 text-sm text-light/70">
              <li>
                <a href="tel:+33751460845" className="hover:text-accent transition">
                  {t('footer.phone')}
                </a>
              </li>
              <li>
                <a href="mailto:contact@monrecruiter.fr" className="hover:text-accent transition">
                  {t('footer.email')}
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold mb-4 text-white">Liens</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-light/70 hover:text-accent transition">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/jobs" className="text-light/70 hover:text-accent transition">
                  Offres d'emploi
                </Link>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          variants={itemVariants}
          className="border-t border-accent/20 pt-8 text-center text-light/50 text-sm"
        >
          <p>© 2024 MON RECRUITER - {t('footer.rights')}</p>
        </motion.div>
      </div>
    </motion.footer>
  )
}

export default Footer
