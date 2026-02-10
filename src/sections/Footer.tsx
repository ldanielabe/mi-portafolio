import { portfolioData } from "../data/portfolioData"

export default function Footer() {
  return (
    <footer className="py-6 bg-black text-white text-center">
      <p>
        © {new Date().getFullYear()} {portfolioData.personal.name}. All rights reserved.
      </p>
    </footer>
  )
}
