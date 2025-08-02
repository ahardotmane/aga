"use client"

import { useLanguage } from "./language-context"

export function Services() {
  const { t } = useLanguage()

  const services = [
    {
      titleKey: "seo",
      descKey: "seoDesc",
      icon: "/seo-bro.svg",
    },
    {
      titleKey: "development",
      descKey: "developmentDesc",
      icon: "/development.svg",
    },
    {
      titleKey: "ecommerce",
      descKey: "ecommerceDesc",
      icon: "/e-commerce.svg",
    },
    {
      titleKey: "branding",
      descKey: "brandingDesc",
      icon: "/strategie-marque.svg",
    },
    {
      titleKey: "hosting",
      descKey: "hostingDesc",
      icon: "/hebergement.svg",
    },
    {
      titleKey: "design",
      descKey: "designDesc",
      icon: "/design-graphique.svg",
    },
  ]

  return (
    <section id="services" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">{t("servicesTitle")}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 hover:bg-[#ffdd00]/90 group"
            >
              <div className="mb-4 flex justify-center">
                <img
                  src={service.icon || "/placeholder.svg"}
                  alt={t(service.titleKey)}
                  className="w-16 h-16 object-contain"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2 text-center group-hover:text-white">
                {t(service.titleKey)}
              </h3>
              <p className="text-gray-600 leading-relaxed text-center text-sm group-hover:text-white">
                {t(service.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
