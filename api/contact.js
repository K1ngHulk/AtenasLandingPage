import { validateLeadPayload } from '../shared/contactValidation.js';

const DEFAULT_SPERANT_URL = 'https://api.eterniasoft.com/v3';
const REQUEST_TIMEOUT_MS = 10000;

function parsePositiveInt(value) {
  const parsed = Number.parseInt(value, 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}

function getSperantConfig() {
  const apiUrl = (process.env.SPERANT_API_URL || DEFAULT_SPERANT_URL).replace(/\/+$/, '');
  const apiToken = (process.env.SPERANT_API_TOKEN || '').trim();
  const projectId = parsePositiveInt(process.env.SPERANT_PROJECT_ID);
  const inputChannelId = parsePositiveInt(process.env.SPERANT_INPUT_CHANNEL_ID);
  const sourceId = parsePositiveInt(process.env.SPERANT_SOURCE_ID);
  const interestTypeId = parsePositiveInt(process.env.SPERANT_INTEREST_TYPE_ID);

  if (!apiToken || !projectId || !inputChannelId || !sourceId || !interestTypeId) {
    return null;
  }

  return {
    apiUrl,
    apiToken,
    projectId,
    inputChannelId,
    sourceId,
    interestTypeId,
  };
}

function buildSperantPayload(lead, config) {
  return {
    fname: lead.firstName,
    ...(lead.lastName ? { lname: lead.lastName } : {}),
    email: lead.email,
    phone: lead.phone,
    project_id: config.projectId,
    input_channel_id: config.inputChannelId,
    source_id: config.sourceId,
    interest_type_id: config.interestTypeId,
    observation: 'Lead registrado desde Landing Page Atenas',
    ...(lead.utmSource ? { utm_source: lead.utmSource } : {}),
    ...(lead.utmMedium ? { utm_medium: lead.utmMedium } : {}),
    ...(lead.utmCampaign ? { utm_campaign: lead.utmCampaign } : {}),
    ...(lead.utmTerm ? { utm_term: lead.utmTerm } : {}),
    ...(lead.utmContent ? { utm_content: lead.utmContent } : {}),
  };
}

/**
 * Serverless endpoint compatible con Vercel y el dev server de Vite.
 * Envía los leads validados a Sperant API v3 (POST /clients).
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Método no permitido.' });
  }

  const validation = validateLeadPayload(req.body);
  if (!validation.valid) {
    return res.status(400).json({ ok: false, error: validation.error });
  }

  const config = getSperantConfig();
  if (!config) {
    console.error('[api/contact] Faltan variables de entorno de Sperant.');
    return res.status(500).json({
      ok: false,
      error: 'El servicio de contacto no está configurado correctamente.',
    });
  }

  const sperantPayload = buildSperantPayload(validation.lead, config);

  try {
    const sperantRes = await fetch(`${config.apiUrl}/clients`, {
      method: 'POST',
      headers: {
        Authorization: config.apiToken,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(sperantPayload),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    const sperantBody = await sperantRes.json().catch(() => ({}));

    if (!sperantRes.ok) {
      console.error('[api/contact] Sperant rechazó el lead:', sperantRes.status, sperantBody);
      return res.status(502).json({
        ok: false,
        error: 'No pudimos registrar tu solicitud en este momento. Intenta nuevamente.',
      });
    }

    const clientId = sperantBody?.data?.id || null;
    console.info('[api/contact] Lead enviado a Sperant:', { clientId });

    return res.status(200).json({
      ok: true,
      message: 'Gracias por tu interés. Nuestro equipo se pondrá en contacto contigo pronto.',
      clientId,
    });
  } catch (error) {
    console.error('[api/contact] Error de conexión con Sperant:', error);
    return res.status(502).json({
      ok: false,
      error: 'Error de conexión al enviar tu solicitud. Intenta nuevamente en unos segundos.',
    });
  }
}
