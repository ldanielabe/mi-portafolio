import Container from "../components/Container"
import { useLanguage } from "../context/LanguageContext"
import { portfolioData } from "../data/portfolioData"
import { motion } from "framer-motion"

export default function Projects() {
  const { language } = useLanguage()

  return (
    <section id="projects" className="py-24 bg-white dark:bg-gray-950">
      <Container>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          {language === "en" ? "Projects" : "Proyectos"}
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="bg-gray-100 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg"
            >
              {project.image && (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
              )}

              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold">{project.title}</h3>

                <p className="text-gray-600 dark:text-gray-300">
                  {project.description[language]}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs bg-indigo-600 text-white px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-4 flex-wrap">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm"
                    >
                      Live Demo
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      className="border border-indigo-600 px-4 py-2 rounded-lg text-sm"
                    >
                      GitHub
                    </a>
                  )}

                  {project.video && (
                    <a
                      href={project.video}
                      target="_blank"
                      className="border border-red-500 text-red-500 px-4 py-2 rounded-lg text-sm"
                    >
                      Watch Video
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
