import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      nav: {
        home: 'Accueil',
        jobs: 'Offres d\'emploi',
        about: 'À propos',
        contact: 'Contact',
        admin: 'Admin',
      },
      home: {
        title: 'Bienvenue chez MON RECRUITER',
        subtitle: 'Connecter les talents avec les opportunités',
        cta: 'Voir les offres',
        features: {
          internship: 'Stages',
          recruitment: 'Recrutement',
          talent: 'Talent Pool',
        },
      },
      jobs: {
        title: 'Nos offres d\'emploi',
        search: 'Rechercher une offre',
        apply: 'Postuler',
        noJobs: 'Aucune offre disponible',
      },
      apply: {
        title: 'Postuler',
        firstName: 'Prénom',
        lastName: 'Nom',
        email: 'Email',
        phone: 'Téléphone',
        cv: 'CV (PDF)',
        coverLetter: 'Lettre de motivation',
        submit: 'Envoyer',
      },
      contact: {
        title: 'Nous contacter',
        message: 'Message',
        send: 'Envoyer',
      },
      footer: {
        company: 'MON RECRUITER',
        address: '128 Rue La Boetie, 75008 Paris',
        phone: '+33 7 51 46 08 45',
        email: 'contact@monrecruiter.fr',
        rights: 'Tous droits réservés',
      },
    },
  },
  en: {
    translation: {
      nav: {
        home: 'Home',
        jobs: 'Jobs',
        about: 'About',
        contact: 'Contact',
        admin: 'Admin',
      },
      home: {
        title: 'Welcome to MON RECRUITER',
        subtitle: 'Connecting Talent with Opportunity',
        cta: 'View Jobs',
        features: {
          internship: 'Internships',
          recruitment: 'Recruitment',
          talent: 'Talent Pool',
        },
      },
      jobs: {
        title: 'Our Job Offers',
        search: 'Search for a job',
        apply: 'Apply',
        noJobs: 'No jobs available',
      },
      apply: {
        title: 'Apply',
        firstName: 'First Name',
        lastName: 'Last Name',
        email: 'Email',
        phone: 'Phone',
        cv: 'CV (PDF)',
        coverLetter: 'Cover Letter',
        submit: 'Submit',
      },
      contact: {
        title: 'Contact Us',
        message: 'Message',
        send: 'Send',
      },
      footer: {
        company: 'MON RECRUITER',
        address: '128 Rue La Boetie, 75008 Paris',
        phone: '+33 7 51 46 08 45',
        email: 'contact@monrecruiter.fr',
        rights: 'All rights reserved',
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'fr',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
