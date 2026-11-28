import { useState } from 'react';
import { CONTACT_FIELDS } from '../data/landingData';
import { submitContactLead } from '../services/contactService';

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
};

const INPUT_CLASS =
  'min-w-0 border-0 border-b border-white/50 bg-transparent px-[5px] py-3 text-[12px] text-white outline-none placeholder:text-white placeholder:opacity-85 focus:border-white';

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: 'loading', message: '' });

    try {
      const response = await submitContactLead(form);
      setStatus({ type: 'success', message: response.message });
      setForm(INITIAL_FORM);
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    }
  };

  const isLoading = status.type === 'loading';

  return (
    <section
      id="contacto"
      className="grid grid-cols-1 gap-[30px] bg-coral px-[7%] py-[55px] text-white sm:grid-cols-2 sm:gap-[50px] sm:px-[max(7%,calc((100%-1120px)/2))] sm:py-[65px]"
    >
      <div>
        <h2 className="text-[clamp(23px,2.5vw,32px)] font-light leading-[1.5] tracking-[5px]">
          ¿QUIERES SABER MÁS?
        </h2>
        <p className="mt-[15px] text-[12px] leading-[2] opacity-90">
          Déjanos tus datos y nuestro equipo se pondrá en contacto contigo.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-[15px] sm:grid-cols-2">
        {CONTACT_FIELDS.map((field) => (
          <input
            key={field.name}
            type={field.type}
            name={field.name}
            value={form[field.name]}
            onChange={handleChange}
            placeholder={field.label}
            aria-label={field.label}
            autoComplete={field.autoComplete}
            required={field.required}
            className={INPUT_CLASS}
          />
        ))}

        <div className="flex flex-col items-start gap-3 sm:col-span-2">
          <button
            type="submit"
            disabled={isLoading}
            className="cursor-pointer rounded-[30px] border-0 bg-white px-[25px] py-[13px] text-[10px] tracking-[2px] text-coral transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? 'ENVIANDO...' : 'SOLICITAR INFORMACIÓN'}
          </button>

          {status.message && (
            <p
              role="status"
              className={`text-[12px] leading-[1.6] ${
                status.type === 'error' ? 'font-medium text-white underline' : 'text-white/95'
              }`}
            >
              {status.message}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
