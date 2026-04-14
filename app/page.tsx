import Image from "next/image"
import { Code, Cpu, Layers, Target, CheckCircle2, Zap, ArrowRight, Terminal } from "lucide-react"
import { WebGLShader } from "@/components/ui/web-gl-shader"
import { LiquidButton } from "@/components/ui/liquid-glass-button"
import { ContactForm } from "@/components/ui/contact-form"
import { FadeIn } from "@/components/ui/fade-in"

const services = [
  {
    icon: <Code className="w-6 h-6 text-violet-400" />,
    number: "01",
    title: "Desarrollo Web Premium",
    description: "Aplicaciones web modernas, ultrarrápidas y diseñadas con psicología de conversión visual para captar más clientes.",
  },
  {
    icon: <Layers className="w-6 h-6 text-cyan-400" />,
    number: "02",
    title: "Software a Medida",
    description: "Sistemas corporativos diseñados exactamente para solucionar los cuellos de botella y digitalizar la operación de tu empresa.",
  },
  {
    icon: <Cpu className="w-6 h-6 text-fuchsia-400" />,
    number: "03",
    title: "IA & Automatización",
    description: "Implementación de Agentes de Inteligencia Artificial que trabajan 24/7 para reducir costos operativos dramáticamente.",
  },
]

const processSteps = [
  {
    icon: <Target className="w-6 h-6 text-violet-400" />,
    title: "1. Descubrimiento Estratégico",
    description: "No solo escribimos código. Analizamos tu negocio a fondo, mapeamos los desafíos operativos y trazamos el plan técnico con mayor ROI.",
  },
  {
    icon: <Terminal className="w-6 h-6 text-cyan-400" />,
    title: "2. Ingeniería de Vanguardia",
    description: "Desarrollo en sprints cortos con las mismas tecnologías que utilizan Google, Vercel o Stripe. Calidad de código insuperable.",
  },
  {
    icon: <CheckCircle2 className="w-6 h-6 text-emerald-400" />,
    title: "3. Despliegue y Escalamiento",
    description: "Lanzamos el sistema en infraestructura en la nube altamente segura, preparado para soportar miles de usuarios concurrentes.",
  },
]

const projects = [
  {
    tag: "SaaS Corporativo",
    accent: "from-violet-500 to-purple-600",
    name: "SIB — Sistema Integral",
    description: "Plataforma Core de administración desarrollada para digitalizar y centralizar métricas de negocio. Reduce el trabajo manual en administración en un estimado de 60%.",
    image: "/sib_dashboard.png"
  },
  {
    tag: "Inteligencia Artificial",
    accent: "from-cyan-500 to-teal-600",
    name: "AI Script Studio",
    description: "Entorno creativo potenciado con Inteligencia Artificial. Asiste en tiempo real para generar narrativas de forma hiper-productiva y vencer el bloqueo creativo.",
    image: "/ai_script_generator.png"
  },
]

export default function Home() {
  return (
    <div className="relative w-full overflow-hidden bg-zinc-950">
      <WebGLShader />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section
        aria-labelledby="hero-heading"
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
      >
        <FadeIn delay={0.1}>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-sm transition-colors hover:border-white/20">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs font-medium text-emerald-400">Disponibilidad para Q3 / Q4</span>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <h1
            id="hero-heading"
            className="mb-8 max-w-4xl font-heading text-5xl font-extrabold tracking-tight text-white md:text-[clamp(3.5rem,8vw,6.5rem)] leading-[1.05]"
          >
            Software que convierte <br />
            <em className="not-italic bg-gradient-to-r from-violet-300 via-white to-cyan-300 bg-clip-text text-transparent opacity-90 drop-shadow-sm">
              ideas en dominio
            </em>
          </h1>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p className="mb-12 max-w-xl text-lg leading-relaxed text-zinc-400">
            JStudio diseña y desarrolla ecosistemas digitales clase mundial impulsados por IA para empresas que se rehúsan a ser convencionales.
          </p>
        </FadeIn>

        <FadeIn delay={0.4} direction="up">
          <a href="#contacto" className="group">
            <LiquidButton
              className="text-white border border-white/20 rounded-full font-semibold px-8 hover:-translate-y-1 transition-transform"
              size="xl"
            >
              Comenzar un Proyecto
              <ArrowRight className="ml-2 inline-block w-4 h-4 transition-transform group-hover:translate-x-1" />
            </LiquidButton>
          </a>
        </FadeIn>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          aria-hidden="true"
        >
          <svg className="animate-bounce text-white/20" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14" /><path d="m19 12-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ── Social Proof / Tech Banner ─────────────────────── */}
      <section className="relative z-10 border-y border-white/5 bg-zinc-950/40 backdrop-blur-md px-6 py-8" style={{ background: "linear-gradient(to bottom, transparent, rgb(9 9 11 / 0.80) 100%)" }}>
         <div className="mx-auto max-w-5xl text-center">
            <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-6">Stack Tecnológico y Especialidad</p>
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 text-zinc-400 font-medium">
               <span className="flex items-center gap-2 hover:text-white transition-colors"><Zap className="w-4 h-4 text-violet-500" /> Next.js / React</span>
               <span className="flex items-center gap-2 hover:text-white transition-colors"><Cpu className="w-4 h-4 text-cyan-500" /> WebGL / Three.js</span>
               <span className="flex items-center gap-2 hover:text-white transition-colors"><Code className="w-4 h-4 text-emerald-500" /> Tailwind CSS v4</span>
               <span className="flex items-center gap-2 hover:text-white transition-colors"><Layers className="w-4 h-4 text-fuchsia-500" /> Arquitectura Cloud</span>
            </div>
         </div>
      </section>

      {/* ── Servicios ────────────────────────────────────── */}
      <section
        id="servicios"
        aria-labelledby="servicios-heading"
        className="relative z-10 backdrop-blur-sm px-6 py-32 scroll-mt-20"
        style={{ background: "linear-gradient(to bottom, rgb(9 9 11 / 0.80), rgb(9 9 11 / 0.95))" }}
      >
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-violet-400">
              Especialidades
            </p>
            <h2
              id="servicios-heading"
              className="mb-16 font-heading text-4xl font-bold text-white md:text-5xl"
            >
              Cómo transformamos tu empresa.
            </h2>
          </FadeIn>

          <div className="grid gap-px md:grid-cols-3 border border-white/5 rounded-2xl overflow-hidden bg-white/5">
            {services.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.15}>
                <div className="group relative bg-zinc-950/80 p-10 h-full transition-colors hover:bg-zinc-900/40">
                  <div className="absolute top-0 left-0 h-px w-0 bg-gradient-to-r from-violet-500 via-cyan-400 to-transparent transition-all duration-700 group-hover:w-full" />
                  
                  <div className="mb-6 flex items-center justify-between">
                    <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                        {s.icon}
                    </div>
                    <span className="font-mono text-xs text-white/30">
                      {s.number}
                    </span>
                  </div>
                  <h3 className="mb-4 text-xl font-bold text-white">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-400">{s.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Metodología / Process ───────────────────────────────────── */}
      <section className="relative z-10 px-6 py-24 bg-zinc-950/98">
          <div className="mx-auto max-w-5xl">
            <FadeIn>
                <div className="mb-16 max-w-2xl">
                    <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
                        Proceso de Desarrollo
                    </p>
                    <h2 className="text-3xl font-bold text-white md:text-4xl">
                        Un enfoque riguroso desde el primer día.
                    </h2>
                </div>
            </FadeIn>

            <div className="grid gap-8 md:grid-cols-3 relative">
                <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 -translate-y-1/2 hidden md:block" />
                {processSteps.map((step, i) => (
                    <FadeIn key={step.title} delay={i * 0.2}>
                        <div className="relative bg-zinc-900/60 border border-white/5 p-8 rounded-2xl backdrop-blur-md">
                            <div className="mb-6">{step.icon}</div>
                            <h3 className="mb-3 font-semibold text-lg text-white">{step.title}</h3>
                            <p className="text-sm text-zinc-400 leading-relaxed">{step.description}</p>
                        </div>
                    </FadeIn>
                ))}
            </div>
          </div>
      </section>

      {/* ── Portafolio ───────────────────────────────────── */}
      <section
        id="portafolio"
        aria-labelledby="portafolio-heading"
        className="relative z-10 px-6 py-32 scroll-mt-20"
        style={{ background: "linear-gradient(to bottom, rgb(9 9 11 / 0.95), rgb(24 24 27 / 0.95) 80%, rgb(9 9 11 / 0.95))" }}
      >
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Caso de Éxito
            </p>
            <h2
              id="portafolio-heading"
              className="mb-16 font-heading text-4xl font-bold text-white md:text-5xl"
            >
              Tecnología probada.
            </h2>
          </FadeIn>

          <div className="flex flex-col gap-16">
            {projects.map((p, i) => (
              <FadeIn key={p.name} delay={0.1} direction={i % 2 === 0 ? "left" : "right"}>
                <article className="group grid grid-cols-1 md:grid-cols-2 gap-8 items-center rounded-3xl border border-white/5 bg-zinc-950/40 p-3 overflow-hidden transition-all hover:border-white/20">
                  <div className={`order-2 ${i % 2 === 0 ? "md:order-1" : "md:order-2"} p-8`}>
                    <span className="mb-6 inline-block rounded-full border border-white/10 px-4 py-1 text-xs text-zinc-400 font-mono">
                      {p.tag}
                    </span>
                    <h3 className="mb-5 font-heading text-3xl font-bold text-white tracking-tight">
                      {p.name}
                    </h3>
                    <p className="text-base leading-relaxed text-zinc-400 mb-8">{p.description}</p>
                    <button className="text-sm flex items-center gap-2 text-white/70 hover:text-white transition-colors group-hover:text-white">
                        Ver Detalles <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                  
                  <div className={`order-1 ${i % 2 === 0 ? "md:order-2" : "md:order-1"} relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/10`}>
                     <div className={`absolute inset-0 z-10 opacity-30 mix-blend-overlay group-hover:opacity-0 transition-opacity bg-gradient-to-tr ${p.accent}`} />
                     <Image
                        src={p.image}
                        alt={`Preview de ${p.name}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                     />
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contacto ─────────────────────────────────────── */}
      <section
        id="contacto"
        aria-labelledby="contacto-heading"
        className="relative z-10 px-6 py-32 scroll-mt-20"
        style={{ background: "linear-gradient(to top, rgb(9 9 11 / 1), rgb(9 9 11 / 0.95))" }}
      >
        <div className="mx-auto max-w-5xl">
            <div className="grid md:grid-cols-2 gap-16 items-start">
                <FadeIn direction="right">
                    <div>
                        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-violet-400">
                            Hablemos
                        </p>
                        <h2
                            id="contacto-heading"
                            className="mb-6 font-heading text-4xl font-bold text-white leading-tight"
                        >
                            Es hora de digitalizar y dominar tu mercado.
                        </h2>
                        <p className="mb-10 text-lg text-zinc-400 leading-relaxed">
                            Conversemos sin compromiso. Si identifico que puedo multiplicar el impacto de tus sistemas o aportar IA para ahorrar recursos, armaremos un esquema a tu medida.
                        </p>

                        <div className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                            <h3 className="text-xl font-bold text-white mb-2">Johan Samudio</h3>
                            <p className="text-zinc-400 mb-8 font-mono text-sm">Principal Engineer @ JStudio</p>
                            
                            <div className="flex flex-col gap-4">
                                <a
                                href="mailto:johan.samudiotrabajo@gmail.com"
                                className="flex items-center gap-4 text-zinc-300 hover:text-white transition-colors"
                                >
                                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                    <Target className="w-5 h-5 text-violet-400" />
                                </div>
                                <span className="font-medium text-sm">johan.samudiotrabajo@gmail.com</span>
                                </a>
                                <a
                                href="tel:+50768094813"
                                className="flex items-center gap-4 text-zinc-300 hover:text-white transition-colors"
                                >
                                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                    <Zap className="w-5 h-5 text-cyan-400" />
                                </div>
                                <span className="font-medium text-sm">+507 68094813</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </FadeIn>

                <FadeIn direction="left" delay={0.2}>
                    <div className="p-8 sm:p-10 rounded-3xl border border-white/10 bg-zinc-950/80 shadow-2xl backdrop-blur-xl">
                        <ContactForm />
                    </div>
                </FadeIn>
            </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="relative z-20 border-t border-white/10 bg-zinc-950 px-6 py-12">
        <div className="mx-auto flex max-w-5xl flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
                  <span className="text-white font-bold font-heading">J</span>
              </div>
              <span className="text-lg font-bold text-white tracking-tight">JStudio</span>
          </div>
          <span className="text-sm text-zinc-500">&copy; {new Date().getFullYear()} Johan Samudio. Building with precision.</span>
        </div>
      </footer>
    </div>
  )
}
