import { motion } from "framer-motion"
import Container from "../components/Container"
import { useLanguage } from "../context/LanguageContext"
import { portfolioData } from "../data/portfolioData"

export default function Hero() {
  const { language } = useLanguage()

  return (
    <section className="min-h-[80vh] flex items-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
      <Container>
        <div className="flex flex-col items-center text-center space-y-6">

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="/profile.png"
              alt="Daniela - Frontend Developer"
              className="w-40 h-40 md:w-52 md:h-52 rounded-full object-cover border-4 border-white shadow-2xl"
            />
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold"
          >
            {portfolioData.personal.name}
          </motion.h1>

          {/* Role */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-white/90"
          >
            {portfolioData.personal.role[language]}
          </motion.h2>

          {/* Short Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl max-w-xl text-white/80"
          >
            {language === "en"
              ? "Building scalable, high-performance web applications."
              : "Construyendo aplicaciones web escalables y de alto rendimiento."}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4 pt-4"
          >
            <a
              href="/cv-daniela.pdf"
              download
              className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
            >
              {language === "en" ? "Download Resume" : "Descargar CV"}
            </a>

            <a
              href={portfolioData.personal.github}
              target="_blank"
              className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-black transition"
            >
              GitHub
            </a>

            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-black transition"
            >
              LinkedIn
            </a>
          </motion.div>

        </div>
      </Container>
    </section>
  )
}
