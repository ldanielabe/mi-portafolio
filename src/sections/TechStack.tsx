import Container from "../components/Container"
import { portfolioData } from "../data/portfolioData"
import { motion } from "framer-motion"

import { FaReact, FaVuejs, FaNodeJs, FaPhp, FaGitAlt } from "react-icons/fa"
import {
  SiMysql,
  SiTailwindcss,
  SiLaravel,
  SiJavascript,
  SiTypescript,
  SiThreedotjs,
} from "react-icons/si"

const iconMap: any = {
  React: <FaReact className="text-cyan-400" />,
  Vue: <FaVuejs className="text-green-500" />,
  TypeScript: <SiTypescript className="text-blue-600" />,
  JavaScript: <SiJavascript className="text-yellow-400" />,
  "Node.js": <FaNodeJs className="text-green-600" />,
  PHP: <FaPhp className="text-indigo-500" />,
  Laravel: <SiLaravel className="text-red-500" />,
  MySQL: <SiMysql className="text-blue-500" />,
  "Three.js": <SiThreedotjs className="text-black dark:text-white" />,
  "Tailwind CSS": <SiTailwindcss className="text-sky-400" />,
  Git: <FaGitAlt className="text-orange-500" />,
}

export default function TechStack() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900">
      <Container>
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          Tech Stack
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 max-w-5xl mx-auto">
          {portfolioData.techStack.map((tech, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1 }}
              className="flex flex-col items-center justify-center space-y-3 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition"
            >
              <div className="text-5xl">
                {iconMap[tech]}
              </div>
              <p className="font-semibold text-sm md:text-base">
                {tech}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
