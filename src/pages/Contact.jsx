import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { WHATSAPP_NUMBER } from '../lib/constants';
import { buildContactMessage, buildWhatsAppLink } from '../lib/whatsapp';

const WhatsAppIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const CheckIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

const helpTopics = ['Product questions', 'Order-related questions', 'Delivery information', 'Refund questions', 'General support'];

const emptyForm = { name: '', email: '', phone: '', subject: '', message: '' };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Please enter your name.';
  if (!form.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!form.subject.trim()) errors.subject = 'Please enter a subject.';
  if (!form.message.trim()) errors.message = 'Please enter your message.';
  return errors;
}

const inputClass =
  'w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition';

function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [whatsappHref, setWhatsappHref] = useState('');

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const message = buildContactMessage(form);
    const href = buildWhatsAppLink(message, WHATSAPP_NUMBER);
    setWhatsappHref(href);
    setSent(true);
    window.open(href, '_blank', 'noopener,noreferrer');
  }

  function handleSendAnother() {
    setForm(emptyForm);
    setErrors({});
    setSent(false);
  }

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Get in touch</p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-900">Contact Us</h1>
            <p className="mt-5 text-gray-500 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              Have a question about a product, order, delivery, refund, or anything else? We're here to help.
            </p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 items-start">
          {/* Form */}
          <div className="lg:col-span-3 bg-gray-50 rounded-3xl p-6 sm:p-8">
            {sent ? (
              <div className="text-center py-10">
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-100 mb-5">
                  <CheckIcon className="w-6 h-6 text-emerald-600" />
                </span>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Your message is ready</h2>
                <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
                  We opened WhatsApp in a new tab with your details filled in — just hit send there to reach us.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-full px-6 py-3 transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    Open WhatsApp
                  </a>
                  <button type="button" onClick={handleSendAnother} className="text-sm text-gray-500 hover:text-gray-900 underline">
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold text-gray-900 mb-1">Send us a message</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Your name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      className={inputClass}
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Email address *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className={inputClass}
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Phone number (optional)</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">Subject *</label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={(e) => updateField('subject', e.target.value)}
                      className={inputClass}
                    />
                    {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">Message *</label>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    className={inputClass}
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-full px-6 py-3.5 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Send via WhatsApp
                </button>
                <p className="text-xs text-gray-400 text-center">
                  We'll open WhatsApp with your message pre-filled — you just tap send.
                </p>
              </form>
            )}
          </div>

          {/* WhatsApp info */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-3xl p-6 sm:p-8 text-white">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/15 mb-5">
                <WhatsAppIcon className="w-6 h-6" />
              </span>
              <h3 className="text-xl font-bold mb-2">Prefer to chat directly?</h3>
              <p className="text-sm text-emerald-50 leading-relaxed mb-6">Message us on WhatsApp any time for:</p>
              <ul className="flex flex-col gap-2.5 mb-7">
                {helpTopics.map((topic) => (
                  <li key={topic} className="flex items-center gap-2.5 text-sm text-emerald-50">
                    <CheckIcon className="w-4 h-4 text-white flex-shrink-0" />
                    {topic}
                  </li>
                ))}
              </ul>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-emerald-700 text-sm font-semibold rounded-full px-5 py-3 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer showOrderBanner={false} />
    </div>
  );
}

export default Contact;
