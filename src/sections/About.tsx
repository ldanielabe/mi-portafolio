import { motion } from "framer-motion"
import Container from "../components/Container"
import { useLanguage } from "../context/LanguageContext"
import { portfolioData } from "../data/portfolioData"

export default function About() {
  const { language } = useLanguage()

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900">
      <Container>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-12"
        >
          {language === "en" ? "About Me" : "Sobre Mí"}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto text-lg leading-relaxed whitespace-pre-line text-gray-700 dark:text-gray-300"
        >
          {portfolioData.bio[language]}
        </motion.p>

      </Container>
    </section>
  )
}
