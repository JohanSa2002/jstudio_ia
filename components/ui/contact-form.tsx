"use client"

import { useState } from "react"

export function ContactForm() {
  const [fields, setFields] = useState({ name: "", email: "", message: "" })
  const [sent, setSent] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Contacto desde JStudio — ${fields.name}`)
    const body = encodeURIComponent(
      `Nombre: ${fields.name}\nCorreo: ${fields.email}\n\nMensaje:\n${fields.message}`
    )
    window.location.href = `mailto:johan.samudiotrabajo@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-violet-500/50 focus:bg-white/[0.07]"

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="name" className="sr-only">Nombre</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Tu nombre"
            value={fields.name}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div className="flex-1">
          <label htmlFor="email" className="sr-only">Correo electrónico</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="Tu correo"
            value={fields.email}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="sr-only">Mensaje</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Cuéntame sobre tu proyecto..."
          value={fields.message}
          onChange={handleChange}
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          className="rounded-xl border border-violet-500/40 bg-violet-500/10 px-6 py-3 text-sm font-medium text-violet-300 transition-colors hover:border-violet-500/70 hover:bg-violet-500/20"
        >
          Enviar mensaje
        </button>
        {sent && (
          <p className="text-xs text-white/40">
            Abriendo tu cliente de correo...
          </p>
        )}
      </div>
    </form>
  )
}
