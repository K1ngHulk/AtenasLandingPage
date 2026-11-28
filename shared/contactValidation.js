const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * Normalizes and validates contact form fields consistently on client and server.
 */
export function validateLeadPayload(body = {}) {
  const firstName = sanitizeText(body.firstName);
  const lastName = sanitizeText(body.lastName);
  const email = sanitizeText(body.email).toLowerCase();
  const phone = sanitizeText(body.phone);

  if (!firstName) {
    return { valid: false, error: 'El nombre es obligatorio.' };
  }

  if (!EMAIL_REGEX.test(email)) {
    return { valid: false, error: 'Ingresa un correo electrónico válido.' };
  }

  if (phone.replace(/\D/g, '').length < 6) {
    return { valid: false, error: 'Ingresa un teléfono de contacto válido.' };
  }

  return {
    valid: true,
    lead: {
      firstName,
      lastName,
      email,
      phone,
      source: 'landing-atenas',
    },
  };
}

