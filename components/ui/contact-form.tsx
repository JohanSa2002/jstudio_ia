"use client"

import { useActionState } from "react"
import { submitContactForm } from "@/app/actions"
import { CheckCircle2, Loader2, Send } from "lucide-react"

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContactForm, { success: false, error: null })

  if (state.success) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center text-emerald-400 h-full min-h-[300px]">
        <CheckCircle2 className="w-16 h-16 mb-4 opacity-80 animate-pulse" />
        <h3 className="text-2xl font-bold text-white mb-2">¡Solicitud Recibida!</h3>
        <p className="text-zinc-400 text-sm max-w-xs">
          He recibido tu mensaje con éxito. Analizaré los detalles de tu proyecto y me pondré en contacto contigo muy pronto.
        </p>
      </div>
    )
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-zinc-950/50 px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-violet-500/50 focus:bg-white/[0.05]"

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div className="flex flex-col gap-5 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="name" className="sr-only">Nombre</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            disabled={pending}
            placeholder="Tu nombre completo"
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
            disabled={pending}
            placeholder="Tu correo corporativo"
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
          disabled={pending}
          rows={5}
          placeholder="Cuéntame sobre los desafíos de tu proyecto o empresa..."
          className={`${inputClass} resize-none`}
        />
      </div>

      {state.error && (
        <p className="text-sm font-medium text-red-400">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-violet-500/40 bg-violet-600 px-6 py-4 text-sm font-semibold text-white transition-all hover:bg-violet-500 disabled:opacity-50 disabled:cursor-not-allowed group"
      >
        {pending ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-white" />
            Enviando propuesta...
          </>
        ) : (
          <>
            Enviar Solicitud
            <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>
      <p className="text-xs text-center text-zinc-500 mt-2 font-mono">
        Comunicación encriptada. No te enviaré spam.
      </p>
    </form>
  )
}
