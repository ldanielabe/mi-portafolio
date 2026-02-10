import Container from "../components/Container"
import { useLanguage } from "../context/LanguageContext"
import { portfolioData } from "../data/portfolioData"

export default function Contact() {
  const { language } = useLanguage()

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <Container>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
          {language === "en" ? "Contact" : "Contacto"}
        </h2>

        <div className="text-center space-y-4">
          <p>
            {language === "en"
              ? "Feel free to reach out for collaborations or job opportunities."
              : "No dudes en contactarme para colaboraciones u oportunidades laborales."}
          </p>

          <p className="font-semibold">{portfolioData.personal.email}</p>

          <div className="flex justify-center gap-6">
            <a href={portfolioData.personal.github} target="_blank">
              GitHub
            </a>
            <a href={portfolioData.personal.linkedin} target="_blank">
              LinkedIn
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
