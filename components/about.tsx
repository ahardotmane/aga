"use client"

import { useLanguage } from "./language-context"

export function About() {
  const { t } = useLanguage()

  return (
    <section className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content - Left Side */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{t("trustUs")}</p>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">{t("aboutTitle")}</h2>
              <p className="text-lg text-gray-600 leading-relaxed">{t("aboutDesc")}</p>
            </div>

            {/* Statistics */}
            <div className="space-y-6">
              <div>
                <div className="text-6xl font-bold text-[#ffdd00] mb-2">+21</div>
                <p className="text-gray-700 font-semibold uppercase tracking-wide">{t("satisfiedClients")}</p>
              </div>
            </div>
          </div>

          {/* Illustration - Right Side */}
          <div className="relative">
            <div className="relative z-10 flex justify-center">
              <img src="/man.svg" alt="Professional man illustration" className="w-full h-auto max-w-lg mx-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
