import type { ReactNode } from "react"
import Navbar from "../components/Navbar"
import Footer from "../sections/Footer"

interface Props {
  children: ReactNode
}

export default function MainLayout({ children }: Props) {
  return (
    <div className="dark:bg-black dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="pt-16">{children}</main>
      <Footer />
    </div>
  )
}
