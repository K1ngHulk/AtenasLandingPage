import { validateLeadPayload } from '../shared/contactValidation.js';

/**
 * Endpoint serverless JS compatible con Vercel/Netlify y el dev server de Vite.
 * Conecta aquí tu proveedor de correo (Resend, Nodemailer), CRM o base de datos.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Método no permitido.' });
  }

  const result = validateLeadPayload(req.body);
  if (!result.valid) {
    return res.status(400).json({ ok: false, error: result.error });
  }

  const lead = {
    ...result.lead,
    receivedAt: new Date().toISOString(),
  };

  // TODO: Integrar destino definitivo de leads:
  // - Email (Resend / Nodemailer / SendGrid)
  // - CRM (Webhook / HubSpot / Sperant / Zoho)
  // - Base de datos (Supabase / PostgreSQL)
  console.info('[api/contact] Lead recibido:', lead);

  return res.status(200).json({
    ok: true,
    message: 'Gracias por tu interés. Nuestro equipo se pondrá en contacto contigo pronto.',
    leadId: `lead_${Date.now()}`,
  });
}
