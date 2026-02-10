import Container from "../components/Container"
import { useLanguage } from "../context/LanguageContext"
import { portfolioData } from "../data/portfolioData"
import { motion } from "framer-motion"

export default function Skills() {
  const { language } = useLanguage()

  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <Container>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-center mb-12"
        >
          {language === "en" ? "Soft Skills" : "Habilidades Blandas"}
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {portfolioData.softSkills[language].map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow-md text-center"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
