import { WebGLShader } from "@/components/ui/web-gl-shader"
import { LiquidButton } from "@/components/ui/liquid-glass-button"
import SearchComponent from "@/components/ui/animated-glowing-search-bar"

const services = [
  {
    number: "01",
    title: "Desarrollo Web",
    description:
      "Sitios y aplicaciones web modernas, rápidas y optimizadas para convertir visitantes en clientes.",
  },
  {
    number: "02",
    title: "Software a Medida",
    description:
      "Soluciones de software diseñadas exactamente para los procesos y necesidades de tu negocio.",
  },
  {
    number: "03",
    title: "IA & Automatización",
    description:
      "Integra inteligencia artificial en tus flujos de trabajo para reducir costos y escalar más rápido.",
  },
]

const projects = [
  {
    tag: "Software",
    accent: "from-violet-500 to-purple-600",
    name: "SIB",
    description:
      "Sistema integral desarrollado para digitalizar y optimizar procesos de negocio de forma eficiente y escalable.",
  },
  {
    tag: "Inteligencia Artificial",
    accent: "from-cyan-500 to-teal-600",
    name: "Sistema de Generación de Guiones",
    description:
      "Plataforma impulsada por IA que genera guiones automáticamente, ahorrando tiempo y potenciando la creatividad.",
  },
]

export default function Home() {
  return (
    <div className="relative w-full">
      <WebGLShader />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section
        aria-labelledby="hero-heading"
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
      >
        {/* availability badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-sm">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          <span className="text-xs text-green-400">Disponible para nuevos proyectos</span>
        </div>

        {/* headline */}
        <h1
          id="hero-heading"
          className="mb-6 max-w-3xl font-display text-5xl font-extrabold tracking-tight text-white md:text-[clamp(3rem,7vw,5.5rem)] leading-[1.05]"
        >
          Lleva tu negocio de la mano de la{" "}
          <em className="not-italic bg-gradient-to-br from-white to-violet-300 bg-clip-text text-transparent">
            inteligencia artificial
          </em>
        </h1>

        <p className="mb-10 max-w-md text-base leading-relaxed text-white/50">
          Desarrollo web y aplicaciones potenciadas con IA para llevar tu empresa al siguiente nivel.
        </p>

        <a href="#contacto">
          <LiquidButton
            className="text-white border border-white/20 rounded-full"
            size="xl"
          >
            Hablemos
          </LiquidButton>
        </a>

        <p className="mt-10 text-xs text-white/25 font-mono tracking-widest uppercase">
          Johan Samudio · CEO, JStudio
        </p>

        {/* scroll indicator */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          aria-hidden="true"
        >
          <div className="h-8 w-px bg-gradient-to-b from-transparent to-white/20" />
          <svg
            className="animate-bounce text-white/20"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M8 3v10M3 9l5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </section>

      {/* ── Servicios ────────────────────────────────────── */}
      <section
        id="servicios"
        aria-labelledby="servicios-heading"
        className="relative z-10 bg-zinc-950/75 backdrop-blur-sm px-6 py-28 scroll-mt-20"
      >
        <div className="mx-auto max-w-5xl">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-violet-400">
            Servicios
          </p>
          <h2
            id="servicios-heading"
            className="mb-16 font-display text-3xl font-bold text-white md:text-4xl"
          >
            Lo que puedo hacer por ti
          </h2>

          <div className="grid gap-px md:grid-cols-3 border border-white/5 rounded-xl overflow-hidden">
            {services.map((s) => (
              <div
                key={s.title}
                className="group relative bg-zinc-950/60 p-8 transition-colors hover:bg-zinc-900/80"
              >
                {/* top accent line */}
                <div className="absolute top-0 left-0 h-px w-0 bg-gradient-to-r from-violet-500 to-transparent transition-all duration-500 group-hover:w-full" />

                <span className="mb-5 block font-mono text-xs text-violet-400/60">
                  {s.number}
                </span>
                <h3 className="mb-3 font-semibold text-white">{s.title}</h3>
                <p className="text-sm leading-relaxed text-white/45">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portafolio ───────────────────────────────────── */}
      <section
        id="portafolio"
        aria-labelledby="portafolio-heading"
        className="relative z-10 bg-zinc-900/70 backdrop-blur-sm px-6 py-28 scroll-mt-20"
      >
        <div className="mx-auto max-w-5xl">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Portafolio
          </p>
          <h2
            id="portafolio-heading"
            className="mb-16 font-display text-3xl font-bold text-white md:text-4xl"
          >
            Proyectos destacados
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <article
                key={p.name}
                className="group rounded-xl border border-white/10 bg-zinc-950/60 overflow-hidden transition-all hover:border-white/20 hover:bg-zinc-950/80"
              >
                {/* gradient top bar */}
                <div className={`h-px w-full bg-gradient-to-r ${p.accent}`} />

                <div className="p-8">
                  <span className="mb-4 inline-block rounded-full border border-white/10 px-3 py-0.5 text-xs text-white/40 font-mono">
                    {p.tag}
                  </span>
                  <h3 className="mb-3 font-display text-xl font-bold text-white">
                    {p.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/50">{p.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contacto ─────────────────────────────────────── */}
      <section
        id="contacto"
        aria-labelledby="contacto-heading"
        className="relative z-10 bg-zinc-950/75 backdrop-blur-sm px-6 py-28 scroll-mt-20"
      >
        <div className="mx-auto max-w-5xl">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-violet-400">
            Contacto
          </p>
          <h2
            id="contacto-heading"
            className="mb-4 font-display text-3xl font-bold text-white md:text-4xl"
          >
            ¿Tienes un proyecto en mente?
          </h2>
          <p className="mb-12 max-w-md text-white/50">
            Conversemos sobre cómo la tecnología y la IA pueden transformar tu negocio.
          </p>

          <div className="mb-12">
            <SearchComponent
              placeholder="¿En qué puedo ayudarte?"
              ariaLabel="Campo de mensaje de contacto"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="mailto:johan.samudiotrabajo@gmail.com"
              className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-white transition-colors hover:border-white/20 hover:bg-white/10"
            >
              <span className="font-mono text-xs text-violet-400">EMAIL</span>
              johan.samudiotrabajo@gmail.com
            </a>
            <a
              href="tel:+50768094813"
              className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-white transition-colors hover:border-white/20 hover:bg-white/10"
            >
              <span className="font-mono text-xs text-violet-400">TEL</span>
              +507 68094813
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="relative z-10 border-t border-white/5 bg-zinc-950/80 backdrop-blur-sm px-6 py-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <span className="text-sm font-bold text-white">JStudio</span>
          <span className="text-xs text-white/30">&copy; 2025 Johan Samudio</span>
        </div>
      </footer>
    </div>
  )
}
