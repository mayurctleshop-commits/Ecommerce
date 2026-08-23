import { useState } from 'react';
import { WHATSAPP_NUMBER } from '../lib/constants';

const WhatsAppIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const ChevronIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" {...props}>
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

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="bg-white py-16 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column: Sticky Header & CTA */}
          <div className="lg:w-1/3 lg:sticky lg:top-32 h-fit">
            <span className="text-emerald-600 font-semibold tracking-wider uppercase text-sm">
              Support
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Frequently asked questions
            </h2>
            <p className="mt-4 text-lg text-gray-500 leading-relaxed">
              Everything you need to know about placing an order, payments, and delivery.
            </p>

            {/* CTA Card */}
            <div className="mt-10 bg-emerald-50 rounded-3xl p-8 border border-emerald-100 relative overflow-hidden">
              {/* Decorative background element */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-200 rounded-full blur-3xl opacity-50"></div>
              
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-emerald-950">Still have questions?</h3>
                <p className="mt-2 text-sm text-emerald-800/80 leading-relaxed">
                  Can't find the answer you're looking for? Message us directly and our team will get back to you right away.
                </p>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex w-full items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl px-5 py-3.5 transition-all shadow-sm shadow-emerald-200 hover:shadow-md hover:shadow-emerald-300 hover:-translate-y-0.5 active:translate-y-0"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Accordion List */}
          <div className="lg:w-2/3">
            <div className="divide-y divide-gray-200/80 border-t border-gray-200/80">
              {faqs.map(({ q, a }, i) => {
                const isOpen = openIndex === i;
                return (
                  <div key={q} className="py-6 sm:py-8">
                    <button
                      type="button"
                      onClick={() => toggleFAQ(i)}
                      className="w-full flex items-center justify-between gap-6 text-left group"
                      aria-expanded={isOpen}
                    >
                      <span className={`text-base sm:text-lg font-semibold transition-colors duration-200 ${
                        isOpen ? 'text-emerald-600' : 'text-gray-900 group-hover:text-emerald-600'
                      }`}>
                        {q}
                      </span>
                      <span className={`flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-300 ${
                        isOpen 
                          ? 'border-emerald-600 bg-emerald-600 text-white rotate-180' 
                          : 'border-gray-200 bg-transparent text-gray-400 group-hover:border-emerald-200 group-hover:bg-emerald-50 group-hover:text-emerald-500'
                      }`}>
                        <ChevronIcon className="w-4 h-4" />
                      </span>
                    </button>
                    
                    {/* CSS Grid trick for smooth height transition */}
                    <div 
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0 mt-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-gray-600 leading-relaxed pr-10 sm:pr-14 text-sm sm:text-base">
                          {a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

export default Faq;