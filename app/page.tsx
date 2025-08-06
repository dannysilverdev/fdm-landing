"use client"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, MessageCircle, Facebook, Instagram, Twitter, Linkedin, Globe } from "lucide-react"

export default function FDMLanding() {
  const [language, setLanguage] = useState<"es" | "en">("es")

  const translations = {
    es: {
      hero: {
        subtitle: "forestaldelmanio.org",
      },
      about: {
        title: "Acerca de FDM",
        text1:
          "Forestal del Manío es una empresa líder en el sector forestal, comprometida con la sostenibilidad y el manejo responsable de los recursos naturales. Con más de dos décadas de experiencia, nos especializamos en la producción de madera de alta calidad y productos forestales innovadores.",
        text2:
          "Nuestro compromiso con el medio ambiente y las comunidades locales nos ha posicionado como referentes en prácticas forestales sustentables, contribuyendo al desarrollo económico y la conservación de nuestros bosques.",
      },
      catalog: {
        title: "Catálogo FDM",
        text1:
          "Descubre nuestra amplia gama de productos forestales de primera calidad. Desde madera aserrada hasta productos especializados, nuestro catálogo incluye soluciones para construcción, carpintería y proyectos industriales.",
        text2:
          "Cada producto cumple con los más altos estándares de calidad y sostenibilidad, respaldado por certificaciones internacionales que garantizan su origen responsable.",
        button: "Descargar Catálogo",
        downloadUrl: "/catalogs/catalogo-fdm-es.pdf",
        fileName: "Catalogo-FDM-Español.pdf",
      },
      contact: {
        title: "Contáctanos",
        subtitle: "Datos de Contacto",
        phone: "+56 9 1234 5678",
        email: "contacto@forestaldelmanio.org",
        address: "Región del Maule, Chile",
        whatsapp: "Contactar por WhatsApp",
      },
      footer: {
        company: "Forestal del Manío",
        rights: "© 2024 Forestal del Manío. Todos los derechos reservados.",
      },
    },
    en: {
      hero: {
        subtitle: "forestaldelmanio.org",
      },
      about: {
        title: "About FDM",
        text1:
          "Forestal del Manío is a leading company in the forestry sector, committed to sustainability and responsible management of natural resources. With more than two decades of experience, we specialize in the production of high-quality wood and innovative forestry products.",
        text2:
          "Our commitment to the environment and local communities has positioned us as leaders in sustainable forestry practices, contributing to economic development and the conservation of our forests.",
      },
      catalog: {
        title: "FDM Catalog",
        text1:
          "Discover our wide range of premium forestry products. From sawn timber to specialized products, our catalog includes solutions for construction, carpentry and industrial projects.",
        text2:
          "Each product meets the highest quality and sustainability standards, backed by international certifications that guarantee its responsible origin.",
        button: "Download Catalog",
        downloadUrl: "/catalogs/catalog-fdm-en.pdf",
        fileName: "Catalog-FDM-English.pdf",
      },
      contact: {
        title: "Contact Us",
        subtitle: "Contact Information",
        phone: "+56 9 1234 5678",
        email: "contacto@forestaldelmanio.org",
        address: "Maule Region, Chile",
        whatsapp: "Contact via WhatsApp",
      },
      footer: {
        company: "Forestal del Manío",
        rights: "© 2024 Forestal del Manío. All rights reserved.",
      },
    },
  }

  const t = translations[language]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Forestal del Manío - Paisaje forestal"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Language Selector */}
        <div className="absolute top-6 right-6 z-20">
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full p-2">
            <Globe className="h-4 w-4 text-white" />
            <button
              onClick={() => setLanguage("es")}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                language === "es" ? "bg-white text-gray-900" : "text-white hover:bg-white/20"
              }`}
            >
              ES
            </button>
            <button
              onClick={() => setLanguage("en")}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                language === "en" ? "bg-white text-gray-900" : "text-white hover:bg-white/20"
              }`}
            >
              EN
            </button>
          </div>
        </div>

        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-8xl md:text-9xl lg:text-[12rem] font-bold mb-4 tracking-wider">FDM</h1>
          <p className="text-xl md:text-2xl lg:text-3xl font-light tracking-wide">{t.hero.subtitle}</p>
        </div>
      </section>

      {/* Acerca de FDM Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{t.about.title}</h2>
              <p className="text-lg text-gray-600 leading-relaxed">{t.about.text1}</p>
              <p className="text-lg text-gray-600 leading-relaxed">{t.about.text2}</p>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Bosque sustentable FDM"
                width={800}
                height={600}
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Catálogo FDM Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative lg:order-1">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Catálogo de productos FDM"
                width={800}
                height={600}
                className="rounded-lg shadow-xl"
              />
            </div>
            <div className="space-y-6 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{t.catalog.title}</h2>
              <p className="text-lg text-gray-600 leading-relaxed">{t.catalog.text1}</p>
              <p className="text-lg text-gray-600 leading-relaxed">{t.catalog.text2}</p>
              <div className="pt-4">
                <Button size="lg" className="bg-green-700 hover:bg-green-800 text-white px-8 py-3" asChild>
                  <a
                    href={t.catalog.downloadUrl}
                    download={t.catalog.fileName}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.catalog.button}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contáctanos Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">{t.contact.title}</h2>

              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">{t.contact.subtitle}</h3>

                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <Phone className="h-6 w-6 text-green-700" />
                    <span className="text-lg text-gray-600">{t.contact.phone}</span>
                  </div>

                  <div className="flex items-center space-x-4">
                    <Mail className="h-6 w-6 text-green-700" />
                    <span className="text-lg text-gray-600">{t.contact.email}</span>
                  </div>

                  <div className="flex items-center space-x-4">
                    <MapPin className="h-6 w-6 text-green-700" />
                    <span className="text-lg text-gray-600">{t.contact.address}</span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Button
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 flex items-center space-x-2"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>{t.contact.whatsapp}</span>
                </Button>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Oficinas FDM"
                width={800}
                height={600}
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-2">FDM</h3>
              <p className="text-gray-400">{t.footer.company}</p>
            </div>

            <div className="flex justify-center space-x-6">
              <Link
                href="#"
                className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6" />
              </Link>

              <Link
                href="#"
                className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </Link>

              <Link
                href="#"
                className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-6 w-6" />
              </Link>

              <Link
                href="#"
                className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </Link>
            </div>

            <div className="border-t border-gray-800 pt-8">
              <p className="text-gray-400 text-sm">{t.footer.rights}</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
