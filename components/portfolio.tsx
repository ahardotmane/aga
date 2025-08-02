"use client"

import { useState } from "react"
import { useLanguage } from "./language-context"

export function Portfolio() {
  const { t } = useLanguage()
  const [currentIndex, setCurrentIndex] = useState(0)

  const projects = [
    {
      nameKey: "rentCar",
      descKey: "rentCarDesc",
      logo: "/rentcar.jpg",
    },
    {
      nameKey: "fastTrack",
      descKey: "fastTrackDesc",
      logo: "/fasttrack.png",
    },
    {
      nameKey: "dental",
      descKey: "dentalDesc",
      logo: "/dentaire.png",
    },
  ]

  const nextProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length)
  }

  const prevProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + projects.length) % projects.length)
  }

  return (
    <section id="reussites" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">{t("discoverOur")}</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">{t("ourSuccesses")}</h2>
        </div>

        <div className="relative flex items-center justify-center">
          {/* Previous Button */}
          <button
            onClick={prevProject}
            className="absolute left-0 z-10 p-3 hover:scale-110 transition-all duration-300"
          >
            <svg
              className="w-8 h-8 text-[#ffdd00] hover:text-[#e6c400] transition-colors duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={3}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Logo Display */}
          <div className="mx-16 flex justify-center">
            <div className="bg-white/80 backdrop-blur-sm p-12 rounded-xl shadow-lg border border-gray-100 min-w-[300px] min-h-[200px] flex flex-col items-center justify-center group">
              <div className="flex justify-center items-center h-24 mb-6">
                <img
                  src={projects[currentIndex].logo || "/placeholder.svg"}
                  alt={t(projects[currentIndex].nameKey)}
                  className="max-h-full max-w-full object-contain filter grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer"
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{t(projects[currentIndex].nameKey)}</h3>
                <p className="text-sm text-gray-600">{t(projects[currentIndex].descKey)}</p>
              </div>
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={nextProject}
            className="absolute right-0 z-10 p-3 hover:scale-110 transition-all duration-300"
          >
            <svg
              className="w-8 h-8 text-[#ffdd00] hover:text-[#e6c400] transition-colors duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={3}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
