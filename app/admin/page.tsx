'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import { useState } from 'react'

interface JobListing {
  id: string
  title: string
  description: string
  location: string
  type: string
  salary: string
}

const AdminPage = () => {
  const [jobs, setJobs] = useState<JobListing[]>([
    {
      id: '1',
      title: 'Développeur Full Stack',
      description: 'Nous recherchons un développeur Full Stack expérimenté',
      location: 'Paris',
      type: 'CDI',
      salary: '45-55k €/an',
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [newJob, setNewJob] = useState<Omit<JobListing, 'id'>>({
    title: '',
    description: '',
    location: 'Paris',
    type: 'CDI',
    salary: '',
  })

  const handleAddJob = () => {
    if (newJob.title && newJob.description) {
      setJobs([...jobs, { ...newJob, id: Date.now().toString() }])
      setNewJob({ title: '', description: '', location: 'Paris', type: 'CDI', salary: '' })
      setShowForm(false)
    }
  }

  const handleDeleteJob = (id: string) => {
    setJobs(jobs.filter((job) => job.id !== id))
  }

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
            className="text-5xl font-bold mb-12 text-gradient-animate"
          >
            Tableau de Bord Admin
          </motion.h1>

          {/* Add Job Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowForm(!showForm)}
            className="mb-8 px-8 py-4 bg-accent hover:bg-accent/80 text-white font-bold rounded-lg transition glow-effect"
          >
            {showForm ? 'Annuler' : '➕ Ajouter une offre'}
          </motion.button>

          {/* Add Job Form */}
          {showForm && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-12 p-8 bg-primary/50 backdrop-blur rounded-lg border border-accent/30"
            >
              <div className="space-y-6">
                <input
                  type="text"
                  placeholder="Titre du poste"
                  value={newJob.title}
                  onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                  className="w-full px-6 py-3 rounded-lg bg-secondary border-2 border-accent/30 text-white placeholder-light/50 focus:outline-none focus:border-accent transition"
                />
                <textarea
                  placeholder="Description"
                  value={newJob.description}
                  onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                  rows={4}
                  className="w-full px-6 py-3 rounded-lg bg-secondary border-2 border-accent/30 text-white placeholder-light/50 focus:outline-none focus:border-accent transition resize-none"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Lieu"
                    value={newJob.location}
                    onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                    className="px-6 py-3 rounded-lg bg-secondary border-2 border-accent/30 text-white placeholder-light/50 focus:outline-none focus:border-accent transition"
                  />
                  <input
                    type="text"
                    placeholder="Salaire"
                    value={newJob.salary}
                    onChange={(e) => setNewJob({ ...newJob, salary: e.target.value })}
                    className="px-6 py-3 rounded-lg bg-secondary border-2 border-accent/30 text-white placeholder-light/50 focus:outline-none focus:border-accent transition"
                  />
                </div>
                <select
                  value={newJob.type}
                  onChange={(e) => setNewJob({ ...newJob, type: e.target.value })}
                  className="w-full px-6 py-3 rounded-lg bg-secondary border-2 border-accent/30 text-white focus:outline-none focus:border-accent transition"
                >
                  <option value="CDI">CDI</option>
                  <option value="CDD">CDD</option>
                  <option value="Stage">Stage</option>
                  <option value="Freelance">Freelance</option>
                </select>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddJob}
                  className="w-full px-6 py-3 bg-accent hover:bg-accent/80 text-white font-bold rounded-lg transition"
                >
                  Créer l'offre
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Jobs List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {jobs.map((job) => (
              <motion.div
                key={job.id}
                variants={itemVariants}
                whileHover={{ scale: 1.01, boxShadow: '0 0 30px rgba(46, 95, 138, 0.5)' }}
                className="p-6 bg-primary/50 backdrop-blur rounded-lg border border-accent/30 transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{job.title}</h3>
                    <p className="text-accent font-semibold mb-2">{job.description}</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleDeleteJob(job.id)}
                    className="px-4 py-2 bg-red-500/20 hover:bg-red-500/40 text-red-400 rounded-lg transition"
                  >
                    ❌ Supprimer
                  </motion.button>
                </div>
                <div className="flex gap-4 text-light/70 text-sm">
                  <span>📍 {job.location}</span>
                  <span>💰 {job.salary}</span>
                  <span className="px-2 py-1 rounded bg-accent/20 text-accent">{job.type}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default AdminPage
