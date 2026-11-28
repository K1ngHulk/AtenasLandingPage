import { validateLeadPayload } from '../../shared/contactValidation.js';

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact';

/**
 * Valida en cliente con las mismas reglas del servidor y envía el lead al endpoint JS.
 */
export async function submitContactLead(payload) {
  const validation = validateLeadPayload(payload);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  const response = await fetch(CONTACT_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(validation.lead),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data.ok) {
    throw new Error(data.error || 'No se pudo enviar tu solicitud. Intenta nuevamente.');
  }

  return data;
}
