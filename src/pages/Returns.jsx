import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { WHATSAPP_NUMBER } from '../lib/constants';

const LAST_UPDATED = 'August 23, 2026';

const sections = [
  {
    title: '1. Overview',
    body: (
      <p>
        This policy explains how cancellations, returns, and refunds work for orders placed on the Mayureshops website.
        Please read this policy carefully. By placing an order, you agree to these terms.
      </p>
    ),
  },
  {
    title: '2. Refund Policy',
    body: (
      <p>
        <strong>All products are non-refundable. Refunds are not available.</strong> We do not offer cash or bank refunds for any completed orders.
      </p>
    ),
  },
  {
    title: '3. Return Eligibility & Mandatory Unboxing Video',
    body: (
      <>
        <p>
          Returns are accepted only under eligible conditions (such as receiving a damaged, defective, incorrect, or missing item).
        </p>
        <div className="bg-red-50/50 border border-red-100 rounded-xl p-4 my-2 text-red-950">
          <p className="font-semibold mb-2">CRITICAL REQUIREMENT:</p>
          <p className="text-sm">
            To request a return, the customer <strong>must record a complete, continuous unboxing video</strong> from the moment the package is opened.
          </p>
          <ul className="list-disc pl-5 mt-2 flex flex-col gap-1 text-sm">
            <li>The video must show the shipping label clearly.</li>
            <li>The video must be recorded in one single, continuous, unedited shot (no cuts, pauses, or edits).</li>
            <li>The unboxing video is mandatory proof for verifying damaged, defective, incorrect, or missing items.</li>
          </ul>
          <p className="mt-2.5 font-semibold text-sm">
            Without a valid unboxing video, return requests will not be accepted under any circumstances. Customers are not eligible for a return or refund without the required unboxing video.
          </p>
        </div>
      </>
    ),
  },
  {
    title: '4. How to Request a Return',
    body: (
      <p>
        If your order meets the eligible conditions and you have the required unboxing video, message us on WhatsApp within 48 hours of delivery. Please provide your order reference number and send the complete unboxing video.
      </p>
    ),
  },
  {
    title: '5. Exchanges',
    body: (
      <p>
        If a return request is approved based on the unboxing video proof, we will arrange for an exchange/replacement where the requested item is in stock.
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

      <Footer />
    </div>
  );
}

export default Returns;
