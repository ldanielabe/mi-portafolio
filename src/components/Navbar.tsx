import { useState } from "react"
import { useLanguage } from "../context/LanguageContext"
import { portfolioData } from "../data/portfolioData"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { Moon, Sun, Menu, X } from "lucide-react"

export default function Navbar() {
  const { language, toggleLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  const toggleDark = () => {
    document.documentElement.classList.toggle("dark")
  }

  const navLinks = [
    { id: "about", label: language === "en" ? "About" : "Sobre mí" },
    { id: "tech", label: language === "en" ? "Tech" : "Tecnologías" },
    { id: "projects", label: language === "en" ? "Projects" : "Proyectos" },
    { id: "contact", label: language === "en" ? "Contact" : "Contacto" },
  ]

  return (
    <nav className="fixed top-0 w-full backdrop-blur-md bg-white/70 dark:bg-black/70 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="font-bold text-lg">
          {portfolioData.personal.name}
        </h1>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">

          {navLinks.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="hover:text-indigo-600 transition"
            >
              {link.label}
            </a>
          ))}

          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="border px-3 py-1 rounded-lg text-sm"
          >
            {language === "en" ? "ES" : "EN"}
          </button>

          {/* Dark Mode */}
          <button onClick={toggleDark}>
            <Moon size={20} />
          </button>

          {/* Social */}
          <a
            href={portfolioData.personal.github}
            target="_blank"
          >
            <FaGithub size={20} />
          </a>

          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
          >
            <FaLinkedin size={20} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-black px-6 pb-6 space-y-4">

          {navLinks.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="block"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <div className="flex gap-4 pt-4">
            <button
              onClick={toggleLanguage}
              className="border px-3 py-1 rounded-lg text-sm"
            >
              {language === "en" ? "ES" : "EN"}
            </button>

            <button onClick={toggleDark}>
              <Moon size={20} />
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
