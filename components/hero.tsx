"use client"

import { useLanguage } from "./language-context"

export function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content - Left Side */}
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-800 leading-tight">
              {t("heroTitle")
                .split("Nº1")
                .map((part, index) => (
                  <span key={index}>
                    {part}
                    {index === 0 && <span className="text-[#70ffdd]">Nº1</span>}
                  </span>
                ))}
            </h1>
          </div>

          {/* Illustration - Right Side */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="/mobile-marketing.svg"
                alt="Mobile Marketing Digital Agency"
                className="w-full h-auto max-w-lg mx-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
