'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'

const contactSchema = z.object({
  firstName: z.string().min(2, 'Prénom requis'),
  lastName: z.string().min(2, 'Nom requis'),
  email: z.string().email('Email invalide'),
  phone: z.string().min(10, 'Téléphone invalide'),
  subject: z.string().min(5, 'Sujet requis'),
  message: z.string().min(10, 'Message trop court'),
})

type ContactFormData = z.infer<typeof contactSchema>

const ContactPage = () => {
  const { t } = useTranslation()
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    console.log('Contact submitted:', data)
    setSubmitted(true)
    reset()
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
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Info Section */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl font-bold mb-8 text-gradient-animate">
                {t('contact.title')}
              </h1>
              <div className="space-y-8">
                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4"
                >
                  <div className="text-3xl">📍</div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Adresse</h3>
                    <p className="text-light/70">{t('footer.address')}</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4"
                >
                  <div className="text-3xl">📞</div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Téléphone</h3>
                    <a href="tel:+33751460845" className="text-accent hover:text-accent/80 transition">
                      {t('footer.phone')}
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4"
                >
                  <div className="text-3xl">📧</div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Email</h3>
                    <a href="mailto:contact@monrecruiter.fr" className="text-accent hover:text-accent/80 transition">
                      {t('footer.email')}
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4"
                >
                  <div className="text-3xl">🕐</div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Horaires</h3>
                    <p className="text-light/70">Lundi - Vendredi: 9h - 18h</p>
                    <p className="text-light/70">Samedi - Dimanche: Fermé</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Form Section */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-8 p-6 bg-accent/20 border-2 border-accent rounded-lg text-center text-white"
                >
                  ✅ Message envoyé avec succès !
                </motion.div>
              )}

              <motion.form
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <motion.div variants={itemVariants}>
                  <label className="block text-white font-semibold mb-2">Prénom</label>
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

                <motion.div variants={itemVariants}>
                  <label className="block text-white font-semibold mb-2">Nom</label>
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

                <motion.div variants={itemVariants}>
                  <label className="block text-white font-semibold mb-2">Email</label>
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

                <motion.div variants={itemVariants}>
                  <label className="block text-white font-semibold mb-2">Téléphone</label>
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

                <motion.div variants={itemVariants}>
                  <label className="block text-white font-semibold mb-2">Sujet</label>
                  <input
                    {...register('subject')}
                    type="text"
                    placeholder="Sujet de votre message"
                    className="w-full px-6 py-3 rounded-lg bg-secondary border-2 border-accent/30 text-white placeholder-light/50 focus:outline-none focus:border-accent transition"
                  />
                  {errors.subject && (
                    <p className="text-red-400 text-sm mt-1">{errors.subject.message}</p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-white font-semibold mb-2">Message</label>
                  <textarea
                    {...register('message')}
                    placeholder="Votre message..."
                    rows={5}
                    className="w-full px-6 py-3 rounded-lg bg-secondary border-2 border-accent/30 text-white placeholder-light/50 focus:outline-none focus:border-accent transition resize-none"
                  />
                  {errors.message && (
                    <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>
                  )}
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-accent hover:bg-accent/80 text-white font-bold rounded-lg transition glow-effect"
                  >
                    {t('contact.send')}
                  </button>
                </motion.div>
              </motion.form>
            </motion.div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default ContactPage
