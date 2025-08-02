"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Language = "fr" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  fr: {
    // Header
    home: "Accueil",
    services: "Services",
    successes: "Nos réussites",

    // Hero
    heroTitle: "Agence Services Digital Nº1 au Nador",

    // Services
    servicesTitle: "Nos Services",
    seo: "Référencement",
    seoDesc: "Optimisation SEO pour améliorer votre visibilité sur les moteurs de recherche",
    development: "Développement",
    developmentDesc: "Création de sites web modernes et applications sur mesure",
    ecommerce: "Site E-commerce",
    ecommerceDesc: "Solutions de vente en ligne complètes et sécurisées",
    branding: "Stratégie de Marque",
    brandingDesc: "Développement d'identité de marque forte et cohérente",
    hosting: "Hébergement",
    hostingDesc: "Solutions d'hébergement web fiables et performantes",
    design: "Design Graphique",
    designDesc: "Création visuelle professionnelle pour tous vos supports",

    // About
    trustUs: "ILS NOUS FONT CONFIANCE",
    aboutTitle: "Expérience unique et mémorable.",
    aboutDesc:
      "Nous sommes passionnés par notre travail. Nos concepteurs gardent une longueur d'avance pour fournir des conceptions de sites Web attrayantes et conviviales pour que votre entreprise se démarque.",
    satisfiedClients: "CLIENTS SATISFAITS",

    // Portfolio
    discoverOur: "DÉCOUVRIR NOS:",
    ourSuccesses: "Nos réussites",
    rentCar: "Points Rent A Car",
    rentCarDesc: "Location de voitures",
    fastTrack: "Fast Track",
    fastTrackDesc: "Services de voyage",
    dental: "Errachidia Dentaire",
    dentalDesc: "Clinique dentaire",

    // Footer
    footerDesc1: "Agence web à Nador experte en la création",
    footerDesc2: "de sites internet et des boutiques en ligne,",
    footerDesc3: "développement des applications mobiles",
    footerDesc4: "et art graphique.",
    contact: "Contact",
    language: "Langue",
    copyright: "Tous droits réservés © 2025",
  },
  en: {
    // Header
    home: "Home",
    services: "Services",
    successes: "Our Successes",

    // Hero
    heroTitle: "Digital Services Agency #1 in Nador",

    // Services
    servicesTitle: "Our Services",
    seo: "SEO",
    seoDesc: "SEO optimization to improve your visibility on search engines",
    development: "Development",
    developmentDesc: "Creation of modern websites and custom applications",
    ecommerce: "E-commerce Site",
    ecommerceDesc: "Complete and secure online sales solutions",
    branding: "Brand Strategy",
    brandingDesc: "Development of strong and consistent brand identity",
    hosting: "Hosting",
    hostingDesc: "Reliable and high-performance web hosting solutions",
    design: "Graphic Design",
    designDesc: "Professional visual creation for all your media",

    // About
    trustUs: "THEY TRUST US",
    aboutTitle: "Unique and memorable experience.",
    aboutDesc:
      "We are passionate about our work. Our designers stay ahead to provide attractive and user-friendly website designs so your business stands out.",
    satisfiedClients: "SATISFIED CLIENTS",

    // Portfolio
    discoverOur: "DISCOVER OUR:",
    ourSuccesses: "Our Successes",
    rentCar: "Points Rent A Car",
    rentCarDesc: "Car rental",
    fastTrack: "Fast Track",
    fastTrackDesc: "Travel services",
    dental: "Errachidia Dental",
    dentalDesc: "Dental clinic",

    // Footer
    footerDesc1: "Web agency in Nador expert in creating",
    footerDesc2: "websites and online stores,",
    footerDesc3: "mobile application development",
    footerDesc4: "and graphic art.",
    contact: "Contact",
    language: "Language",
    language: "Language",
    copyright: "All rights reserved © 2025",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("fr")

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.fr] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
