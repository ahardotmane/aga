export function ServicesPreview() {
  const services = [
    {
      title: "Développement Web",
      description: "Sites web modernes et performants adaptés à vos besoins",
      icon: "🌐",
    },
    {
      title: "Marketing Digital",
      description: "Stratégies digitales pour maximiser votre visibilité en ligne",
      icon: "📱",
    },
    {
      title: "Design UX/UI",
      description: "Interfaces intuitives et expériences utilisateur exceptionnelles",
      icon: "🎨",
    },
    {
      title: "E-commerce",
      description: "Solutions de vente en ligne complètes et sécurisées",
      icon: "🛒",
    },
  ]

  return (
    <section className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Nos Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des solutions digitales complètes pour propulser votre entreprise vers le succès
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-[#70ffdd] hover:bg-[#5ee6c4] text-gray-800 font-semibold py-4 px-8 rounded-lg transition-all duration-300 text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Voir tous nos services
          </button>
        </div>
      </div>
    </section>
  )
}
