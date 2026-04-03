"use client"

import { useEffect, useState } from "react"

const navLinks = [
  { label: "Servicios", href: "#servicios" },
  { label: "Portafolio", href: "#portafolio" },
  { label: "Contacto", href: "#contacto" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-zinc-950/80 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4"
      >
        <a
          href="#"
          className="font-bold tracking-tight text-white text-sm hover:text-white/80 transition-colors"
          aria-label="JStudio — Inicio"
        >
          JStudio
        </a>

        <ul className="flex items-center gap-6" role="list">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-xs text-white/50 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contacto"
              className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs text-white hover:bg-white/10 transition-colors duration-200"
            >
              Hablemos
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
