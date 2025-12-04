"use client";

import dynamic from "next/dynamic";
import { Image as ImageIcon, Shield, Zap, Smartphone, ArrowLeft } from "lucide-react";
import Link from "next/link";

const HeicToJpgConverter = dynamic(
  () => import("@/components/converters/HeicToJpgConverter").then((mod) => mod.HeicToJpgConverter),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center p-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    )
  }
);

export default function HeicToJpgPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 via-blue-50 to-white dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-950">
        <div className="container mx-auto px-4 py-8 md:py-12">
          {/* Breadcrumb */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Terug naar overzicht
          </Link>

          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center p-3 bg-purple-100 dark:bg-purple-900/50 rounded-2xl mb-6">
              <ImageIcon className="w-8 h-8 text-purple-600 dark:text-purple-400" aria-label="HEIC converter icon" />
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
              HEIC naar JPG{" "}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Converter
              </span>
            </h1>

            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              Converteer je iPhone HEIC foto&apos;s naar JPG formaat.
              Snel, gratis en volledig in je browser.
            </p>

            {/* Feature Pills */}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 rounded-full shadow-sm border border-gray-100 dark:border-gray-700 text-sm">
                <Shield className="w-4 h-4 text-green-500" />
                <span className="text-gray-700 dark:text-gray-300">
                  100% Privé
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 rounded-full shadow-sm border border-gray-100 dark:border-gray-700 text-sm">
                <Zap className="w-4 h-4 text-yellow-500" />
                <span className="text-gray-700 dark:text-gray-300">
                  Geen Upload
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 rounded-full shadow-sm border border-gray-100 dark:border-gray-700 text-sm">
                <Smartphone className="w-4 h-4 text-blue-500" />
                <span className="text-gray-700 dark:text-gray-300">
                  Werkt op Mobiel
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Converter Section */}
      <section className="container mx-auto px-4 py-8 md:py-12">
        <HeicToJpgConverter />
      </section>

      {/* Info Section */}
      <section className="bg-gray-50 dark:bg-gray-900/50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Wat is HEIC?
            </h2>

            <div className="space-y-6">
              <p className="text-gray-600 dark:text-gray-300">
                HEIC (High Efficiency Image Container) is het standaard
                fotoformaat dat Apple gebruikt op iPhones en iPads sinds iOS 11.
                Het biedt betere compressie dan JPG, waardoor foto&apos;s minder
                opslagruimte innemen met dezelfde of betere kwaliteit.
              </p>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Waarom HEIC naar JPG converteren?
                </h3>

                <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center text-purple-600 dark:text-purple-400 text-sm font-medium">
                      1
                    </span>
                    <span>
                      <strong>Compatibiliteit:</strong> Niet alle programma&apos;s
                      en websites ondersteunen HEIC. JPG werkt overal.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center text-purple-600 dark:text-purple-400 text-sm font-medium">
                      2
                    </span>
                    <span>
                      <strong>Delen:</strong> JPG is het meest universele
                      afbeeldingsformaat voor email, social media en websites.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center text-purple-600 dark:text-purple-400 text-sm font-medium">
                      3
                    </span>
                    <span>
                      <strong>Bewerken:</strong> De meeste foto-editors werken
                      beter met JPG bestanden.
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Hoe werkt het?
                </h3>

                <ol className="space-y-2 text-gray-600 dark:text-gray-300 list-decimal list-inside">
                  <li>Sleep je HEIC bestanden naar het uploadveld of klik om te selecteren</li>
                  <li>Pas eventueel de kwaliteit aan via de instellingen</li>
                  <li>Klik op &quot;Converteer&quot; en wacht tot de conversie klaar is</li>
                  <li>Download je JPG bestanden individueel of als ZIP</li>
                </ol>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800">
                <p className="text-sm text-green-800 dark:text-green-200">
                  <strong>Privacy gegarandeerd:</strong> Je bestanden worden
                  volledig in je browser verwerkt. Er wordt niets naar onze
                  servers geüpload.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
