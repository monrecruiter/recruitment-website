'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import Link from 'next/link'
import { useState } from 'react'

interface Job {
  id: string
  title: string
  company: string
  location: string
  type: string
  description: string
  salary: string
}

const JobsPage = () => {
  const { t } = useTranslation()
  const [searchTerm, setSearchTerm] = useState('')

  const jobs: Job[] = [
    {
      id: '1',
      title: 'Développeur Full Stack',
      company: 'MON RECRUITER',
      location: 'Paris',
      type: 'CDI',
      description: 'Nous recherchons un développeur Full Stack expérimenté pour rejoindre notre équipe dynamique.',
      salary: '45-55k €/an',
    },
    {
      id: '2',
      title: 'Stagiaire Marketing Digital',
      company: 'MON RECRUITER',
      location: 'Paris',
      type: 'Stage',
      description: 'Rejoignez notre équipe marketing pour une expérience enrichissante en digital.',
      salary: '600 €/mois',
    },
    {
      id: '3',
      title: 'Responsable Recrutement',
      company: 'MON RECRUITER',
      location: 'Paris',
      type: 'CDI',
      description: 'Pilotez nos projets de recrutement et développez nos partenariats.',
      salary: '35-45k €/an',
    },
    {
      id: '4',
      title: 'Designer UX/UI',
      company: 'MON RECRUITER',
      location: 'Paris',
      type: 'CDI',
      description: 'Créez des expériences utilisateur exceptionnelles pour nos clients.',
      salary: '40-50k €/an',
    },
  ]

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase())
  )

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
    <main>
      <Header />
      <section className="min-h-screen bg-gradient-to-br from-primary via-secondary to-primary pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-center mb-4 text-gradient-animate"
          >
            {t('jobs.title')}
          </motion.h1>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-12 max-w-2xl mx-auto"
          >
            <div className="relative">
              <input
                type="text"
                placeholder={t('jobs.search')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 rounded-lg bg-secondary border-2 border-accent/30 text-white placeholder-light/50 focus:outline-none focus:border-accent transition"
              />
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-2xl"
              >
                🔍
              </motion.div>
            </div>
          </motion.div>

          {/* Jobs Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
          >
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  variants={itemVariants}
                  whileHover={{
                    rotateY: 5,
                    scale: 1.02,
                    boxShadow: '0 0 40px rgba(46, 95, 138, 0.6)',
                  }}
                  className="p-8 bg-primary/50 backdrop-blur rounded-lg border border-accent/30 glow-effect cursor-pointer transition-all"
                  style={{ perspective: '1000px' }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{job.title}</h3>
                      <p className="text-accent font-semibold">{job.company}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium">
                      {job.type}
                    </span>
                  </div>

                  <div className="flex gap-4 mb-4 text-light/70 text-sm">
                    <span>📍 {job.location}</span>
                    <span>💰 {job.salary}</span>
                  </div>

                  <p className="text-light/80 mb-6">{job.description}</p>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      href={`/apply?jobId=${job.id}`}
                      className="inline-block w-full text-center px-6 py-3 bg-accent hover:bg-accent/80 text-white font-bold rounded-lg transition"
                    >
                      {t('jobs.apply')}
                    </Link>
                  </motion.div>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-12"
              >
                <p className="text-light/70 text-lg">{t('jobs.noJobs')}</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default JobsPage
