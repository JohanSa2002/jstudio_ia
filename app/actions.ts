"use server"

export async function submitContactForm(prevState: any, formData: FormData) {
  const name = formData.get("name")
  const email = formData.get("email")
  const message = formData.get("message")

  if (!name || !email || !message) {
    return { success: false, error: "Todos los campos son requeridos." }
  }

  // Simulamos un retraso de red para dar retroalimentación visual al usuario (experiencia fluida de UX)
  await new Promise((resolve) => setTimeout(resolve, 1500))

  console.log(`[SERVER LOG] Nuevo Lead Comercial. De: ${name} <${email}>\nMensaje: ${message}`)
  
  // TODO: Integración con Email
  // En producción real, aquí puedes inicializar Resend:
  // import { Resend } from 'resend';
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({
  //   from: 'onboarding@resend.dev',
  //   to: 'johan.samudiotrabajo@gmail.com',
  //   subject: `Nuevo Lead JStudio: ${name}`,
  //   text: message as string
  // });

  return { success: true, error: null }
}
