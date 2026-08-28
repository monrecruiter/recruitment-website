'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'

const applySchema = z.object({
  firstName: z.string().min(2, 'Prénom requis'),
  lastName: z.string().min(2, 'Nom requis'),
  email: z.string().email('Email invalide'),
  phone: z.string().min(10, 'Téléphone invalide'),
  message: z.string().min(10, 'Message trop court'),
})

type ApplyFormData = z.infer<typeof applySchema>

const ApplyPage = () => {
  const { t } = useTranslation()
  const searchParams = useSearchParams()
  const jobId = searchParams.get('jobId')
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ApplyFormData>({
    resolver: zodResolver(applySchema),
  })

  const onSubmit = async (data: ApplyFormData) => {
    // Simuler l'envoi du formulaire
    console.log('Application submitted:', { ...data, cvFile, jobId })
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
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
        <div className="container mx-auto px-4 max-w-2xl">
          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-center mb-12 text-gradient-animate"
          >
            {t('apply.title')}
          </motion.h1>

          {/* Success Message */}
          {submitted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mb-8 p-6 bg-accent/20 border-2 border-accent rounded-lg text-center text-white"
            >
              ✅ Votre candidature a été envoyée avec succès !
            </motion.div>
          )}

          {/* Form */}
          <motion.form
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            {/* First Name */}
            <motion.div variants={itemVariants}>
              <label className="block text-white font-semibold mb-2">{t('apply.firstName')}</label>
              <input
                {...register('firstName')}
                type="text"
                placeholder="Jean"
                className="w-full px-6 py-3 rounded-lg bg-secondary border-2 border-accent/30 text-white placeholder-light/50 focus:outline-none focus:border-accent transition"
              />
              {errors.firstName && (
                <p className="text-red-400 text-sm mt-1">{errors.firstName.message}</p>
              )}
            </motion.div>

            {/* Last Name */}
            <motion.div variants={itemVariants}>
              <label className="block text-white font-semibold mb-2">{t('apply.lastName')}</label>
              <input
                {...register('lastName')}
                type="text"
                placeholder="Dupont"
                className="w-full px-6 py-3 rounded-lg bg-secondary border-2 border-accent/30 text-white placeholder-light/50 focus:outline-none focus:border-accent transition"
              />
              {errors.lastName && (
                <p className="text-red-400 text-sm mt-1">{errors.lastName.message}</p>
              )}
            </motion.div>

            {/* Email */}
            <motion.div variants={itemVariants}>
              <label className="block text-white font-semibold mb-2">{t('apply.email')}</label>
              <input
                {...register('email')}
                type="email"
                placeholder="jean@example.com"
                className="w-full px-6 py-3 rounded-lg bg-secondary border-2 border-accent/30 text-white placeholder-light/50 focus:outline-none focus:border-accent transition"
              />
              {errors.email && (
                <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
              )}
            </motion.div>

            {/* Phone */}
            <motion.div variants={itemVariants}>
              <label className="block text-white font-semibold mb-2">{t('apply.phone')}</label>
              <input
                {...register('phone')}
                type="tel"
                placeholder="+33 7 XX XX XX XX"
                className="w-full px-6 py-3 rounded-lg bg-secondary border-2 border-accent/30 text-white placeholder-light/50 focus:outline-none focus:border-accent transition"
              />
              {errors.phone && (
                <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>
              )}
            </motion.div>

            {/* CV Upload */}
            <motion.div variants={itemVariants}>
              <label className="block text-white font-semibold mb-2">{t('apply.cv')}</label>
              <div className="relative border-2 border-dashed border-accent/30 rounded-lg p-6 text-center cursor-pointer hover:border-accent transition">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <div className="text-4xl mb-2">📄</div>
                <p className="text-light/70">
                  {cvFile ? cvFile.name : 'Cliquez pour uploader votre CV'}
                </p>
              </div>
            </motion.div>

            {/* Message */}
            <motion.div variants={itemVariants}>
              <label className="block text-white font-semibold mb-2">{t('apply.coverLetter')}</label>
              <textarea
                {...register('message')}
                placeholder="Parlez-nous de vous..."
                rows={5}
                className="w-full px-6 py-3 rounded-lg bg-secondary border-2 border-accent/30 text-white placeholder-light/50 focus:outline-none focus:border-accent transition resize-none"
              />
              {errors.message && (
                <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>
              )}
            </motion.div>

            {/* Submit Button */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <button
                type="submit"
                className="w-full px-8 py-4 bg-accent hover:bg-accent/80 text-white font-bold rounded-lg transition glow-effect"
              >
                {t('apply.submit')}
              </button>
            </motion.div>
          </motion.form>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default ApplyPage
