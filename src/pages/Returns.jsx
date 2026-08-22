import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { WHATSAPP_NUMBER } from '../lib/constants';

const LAST_UPDATED = 'August 22, 2026';

const sections = [
  {
    title: '1. Overview',
    body: (
      <p>
        This policy explains how cancellations, returns, and refunds work for orders placed on the Mayur website.
        It applies alongside our{' '}
        <Link to="/terms" className="underline text-gray-900 hover:text-gray-700">
          Terms of Service
        </Link>
        . Since every order is confirmed and tracked with you directly on WhatsApp, requesting a cancellation,
        return, or refund is as simple as sending us a message there.
      </p>
    ),
  },
  {
    title: '2. When Your Order Can Be Cancelled',
    body: (
      <>
        <p>
          You can cancel or change your order free of charge any time before it's handed over to our courier
          partner — just message us on WhatsApp with your order reference and we'll update or cancel it for you.
        </p>
        <p>
          Once an order has been handed over to the courier, it's already on its way to you and can no longer be
          cancelled. From that point, the return options below apply once the item is delivered.
        </p>
      </>
    ),
  },
  {
    title: '3. Damaged, Defective, or Incorrect Items',
    body: (
      <p>
        If an item arrives damaged, defective, or different from what you ordered, message us on WhatsApp within{' '}
        <strong className="text-gray-900">48 hours of delivery</strong> with photos of the item and its packaging.
        We'll arrange a free replacement or a full refund — your choice. This guarantee applies to every order,
        regardless of a product's individual refund policy below.
      </p>
    ),
  },
  {
    title: '4. Product-Specific Refund Policy (Change of Mind)',
    body: (
      <>
        <p>
          Beyond the damage guarantee above, each product page shows whether that specific item is{' '}
          <strong className="text-gray-900">Refundable</strong> or{' '}
          <strong className="text-gray-900">Non-Refundable</strong>, and if refundable, the number of days after
          delivery you have to request a refund (for example, 7, 14, or 30 days). Please check this before
          ordering — it varies from product to product.
        </p>
        <p>To qualify for a change-of-mind refund on a refundable product, the item generally needs to be:</p>
        <ul className="list-disc pl-5 flex flex-col gap-1.5">
          <li>Unused, unworn, and in its original condition</li>
          <li>In its original packaging, with any tags or accessories included</li>
          <li>Requested within that product's stated refund window, counted from the delivery date</li>
        </ul>
        <p>
          Items marked Non-Refundable on their product page can't be returned for a change of mind — only the
          damage/defect guarantee in Section 3 applies to them.
        </p>
      </>
    ),
  },
  {
    title: '5. How to Request a Cancellation, Return, or Refund',
    body: (
      <p>
        Message us on WhatsApp with your order reference (and photos, for a damaged, defective, or incorrect item).
        Our team will confirm your eligibility and walk you through the next steps — whether that's cancelling your
        order, arranging a pickup or return, or processing a refund.
      </p>
    ),
  },
  {
    title: '6. Refund Method & Timeline',
    body: (
      <p>
        Since payments are arranged directly with you over WhatsApp (via UPI, bank transfer, or Cash on Delivery),
        approved refunds are sent back the same way — typically to the UPI ID or bank account you paid from — once
        we've confirmed the return. We aim to process approved refunds within 5–7 business days.
      </p>
    ),
  },
  {
    title: '7. Exchanges',
    body: (
      <p>
        Prefer a different size, color, or item instead of a refund? Let us know on WhatsApp — we're happy to
        arrange an exchange where the item you'd like is in stock.
      </p>
    ),
  },
];

function Returns() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="border-b border-gray-100">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 sm:py-20 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Legal</p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-900">
              Return, Cancellation &amp; Refund Policy
            </h1>
            <p className="mt-5 text-gray-500 text-base leading-relaxed">
              Changed your mind, or something arrived wrong? Here's exactly how cancellations, returns, and
              refunds work.
            </p>
            <p className="mt-3 text-xs text-gray-400">Last updated: {LAST_UPDATED}</p>
          </div>
        </section>

        {/* Sections */}
        <section className="max-w-3xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="flex flex-col divide-y divide-gray-100">
            {sections.map(({ title, body }) => (
              <div key={title} className="py-8 first:pt-0 last:pb-0">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">{title}</h2>
                <div className="flex flex-col gap-3 text-sm sm:text-base text-gray-600 leading-relaxed">{body}</div>
              </div>
            ))}
          </div>

          {/* Contact callout */}
          <div className="mt-10 bg-gray-50 rounded-2xl p-6 sm:p-8 text-center">
            <h2 className="text-lg font-bold text-gray-900 mb-2">Need to cancel, return, or ask about a refund?</h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              Message us on WhatsApp with your order reference and we'll take it from there.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-gray-900 hover:bg-gray-700 rounded-full px-6 py-3 transition-colors"
              >
                Contact Us
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 bg-white border border-emerald-200 hover:bg-emerald-50 rounded-full px-6 py-3 transition-colors"
              >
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

export default Returns;
