import { useState, useEffect } from "react"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import About from "./pages/About"
import Services from "./pages/Services"
import Blog from "./pages/Blog"
import Contact from "./pages/Contact"
import Privacy from "./pages/Privacy"
import Consultation from "./pages/Consultation"
import Support from "./pages/Support"
import Directors from "./pages/Directors"

const routes: Record<string, React.ComponentType> = {
  "/": Home,
  "/about": About,
  "/services": Services,
  "/director": Directors,
  "/blog": Blog,
  "/contact": Contact,
  "/privacy": Privacy,
  "/consultation": Consultation,
  "/support": Support,
}

const pageTitles: Record<string, string> = {
  "/": "Zynergy Management Group - Financial Solutions for Businesses & First Nations",
  "/about": "About Us - Zynergy Management Group",
  "/services": "Our Services - Zynergy Management Group",
  "/director": "Our Directors - Zynergy Management Group",
  "/blog": "Blog - Zynergy Management Group",
  "/contact": "Contact Us - Zynergy Management Group",
  "/privacy": "Privacy Policy - Zynergy Management Group",
  "/consultation": "Free Consultation - Zynergy Management Group",
  "/support": "Support - Zynergy Management Group",
}

export default function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener("popstate", onPop)

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible")
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    
    // Small delay to ensure DOM is updated after navigation
    const timeout = setTimeout(() => {
      document.querySelectorAll(".reveal").forEach((el) => obs.observe(el))
    }, 50)

    return () => {
      window.removeEventListener("popstate", onPop)
      obs.disconnect()
      clearTimeout(timeout)
    }
  }, [path])

  useEffect(() => {
    document.title = pageTitles[path] || pageTitles["/"]
  }, [path])

  const navigate = (to: string) => {
    window.history.pushState({}, "", to)
    setPath(to)
    window.scrollTo(0, 0)
  }

  const handleLink = (to: string) => {
    navigate(to)
  }

  const Page = routes[path] || Home

  return (
    <div className="app">
      <Navbar activePath={path} onNavigate={handleLink} />
      <main className="main"><Page /></main>
      <Footer onNavigate={handleLink} />
    </div>
  )
}
