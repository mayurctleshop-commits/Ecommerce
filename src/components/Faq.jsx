import { useState } from 'react';
import { WHATSAPP_NUMBER } from '../lib/constants';

const WhatsAppIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const ChevronIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
  </svg>
);

const faqs = [
  {
    q: 'How do I place an order?',
    a: "Browse products and add the ones you want to your cart, then tap the WhatsApp icon in the navbar or footer to send us your cart. Our team confirms pricing, availability, and delivery details with you right in the chat.",
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept UPI and bank transfer, and Cash on Delivery in select locations. Once your order is confirmed on WhatsApp, we share payment details or confirm COD availability for your address.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Once your order is handed over to our courier partner, it typically arrives within 4 to 7 business days depending on your location.',
  },
  {
    q: 'Can I track my order?',
    a: "Yes — as soon as your package is handed over to the courier, we'll send you the tracking ID directly on WhatsApp.",
  },
  {
    q: 'Can I cancel or change my order after confirming?',
    a: "You can cancel or edit your order any time before it's handed over to the courier — just message us on WhatsApp and we'll update it for you.",
  },
  {
    q: 'What if an item I ordered is out of stock?',
    a: "If something in your cart is unavailable, we'll let you know on WhatsApp and suggest similar in-stock alternatives before confirming your order.",
  },
  {
    q: 'What is your return or exchange policy?',
    a: "If an item arrives damaged, defective, or different from what you ordered, message us within 48 hours of delivery with photos and we'll arrange a replacement or refund.",
  },
  {
    q: 'Do you offer bulk or wholesale orders?',
    a: "Yes — for bulk orders, message us with the items and quantities you need and we'll share special pricing and delivery timelines.",
  },
];

function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
      <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-3xl shadow-sm p-6 sm:p-10 lg:p-14">

        {/* Header */}
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-white/15 rounded-full px-3.5 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            FAQ
          </span>
          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Frequently asked questions
          </h2>
        </div>

        {/* Q&A grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {faqs.map(({ q, a }, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={q} className="bg-white/10 rounded-2xl p-5 sm:p-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="w-full flex items-start justify-between gap-4 text-left"
                >
                  <span className="text-sm sm:text-base font-semibold text-white">{q}</span>
                  <span className="flex-shrink-0 w-9 h-9 rounded-lg bg-white shadow-sm flex items-center justify-center text-emerald-700">
                    <ChevronIcon className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm text-emerald-50 leading-relaxed pr-10">{a}</p>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-10 max-w-lg mx-auto text-center bg-white/10 border border-white/15 rounded-2xl p-6 sm:p-8">
          <h3 className="text-xl font-bold text-white">Still have questions?</h3>
          <p className="mt-2 text-sm text-emerald-50 leading-relaxed">
            Can't find the answer you're looking for? Message us on WhatsApp and our team
            will get back to you right away.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-emerald-700 text-sm font-semibold rounded-full px-5 py-3 transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
      </div>
    </section>
  );
}

export default Faq;
