'use client'

import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import Link from 'next/link'
import { useState } from 'react'

const Header = () => {
  const { t, i18n } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'fr' ? 'en' : 'fr')
  }

  const navItems = [
    { label: t('nav.home'), href: '/' },
    { label: t('nav.jobs'), href: '/jobs' },
    { label: t('nav.contact'), href: '/contact' },
  ]

  return (
    <motion.header
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed w-full top-0 z-50 bg-primary/95 backdrop-blur-sm border-b border-accent/20"
    >
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2"
        >
          <Link href="/" className="text-2xl font-bold text-white hover:text-accent transition">
            MON RECRUITER
          </Link>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={item.href}
                className="text-white hover:text-accent transition relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Language Toggle & Admin */}
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleLanguage}
            className="px-3 py-2 rounded-lg bg-accent/10 hover:bg-accent/20 text-accent transition text-sm font-medium"
          >
            {i18n.language === 'fr' ? 'EN' : 'FR'}
          </motion.button>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="/admin"
              className="hidden md:block px-4 py-2 rounded-lg bg-accent hover:bg-accent/80 text-white transition font-medium"
            >
              Admin
            </Link>
          </motion.div>
        </div>
      </nav>
    </motion.header>
  )
}

export default Header
