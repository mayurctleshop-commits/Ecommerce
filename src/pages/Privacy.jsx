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
        This Privacy Policy explains what information the Mayur website collects, how it's used, and who it's
        shared with. We built this site to need as little of your personal information as possible — there are no
        customer accounts, and most of your order is actually arranged directly with us over WhatsApp rather than
        through this website.
      </p>
    ),
  },
  {
    title: '2. Information You Provide to Us',
    body: (
      <>
        <p>
          <strong className="text-gray-900">Contact form:</strong> if you use our{' '}
          <Link to="/contact" className="underline text-gray-900 hover:text-gray-700">
            Contact Us
          </Link>{' '}
          page, the name, email, phone number, subject, and message you enter are used only to open a pre-filled
          WhatsApp message for you to send to us — this website does not save that information to a database.
        </p>
        <p>
          <strong className="text-gray-900">Orders:</strong> when you check out, we record the product, quantity,
          color/size, and price of each item so we can generate an order reference and give you an accurate order
          summary. We do not collect your name, delivery address, or payment details through this website — those
          are shared and confirmed directly with us over WhatsApp once you send your order.
        </p>
      </>
    ),
  },
  {
    title: '3. Information Collected Automatically',
    body: (
      <p>
        Your shopping cart (the products, quantities, and variants you've added) is stored locally in your own
        browser using localStorage, purely so your cart doesn't disappear if you close the tab. It stays on your
        device and is never sent to us until you choose to check out. We don't use cookies, third-party analytics,
        or advertising trackers on this site.
      </p>
    ),
  },
  {
    title: '4. How We Use Your Information',
    body: (
      <p>
        We use the information above only to respond to your questions, process and confirm your order, arrange
        delivery, and improve our products and service. We don't use it for anything else, and we don't build
        advertising profiles from it.
      </p>
    ),
  },
  {
    title: '5. Who We Share Information With',
    body: (
      <>
        <p>
          <strong className="text-gray-900">WhatsApp:</strong> when you message us or send an order via WhatsApp,
          that conversation — including any name, address, or payment details you choose to share there — is
          handled by WhatsApp/Meta under their own privacy policy, not ours.
        </p>
        <p>
          <strong className="text-gray-900">Service providers:</strong> our product catalog and order records are
          hosted with Supabase, our database and infrastructure provider, solely to run this website. We don't sell
          or rent your information to anyone, and we don't share it with third parties for their own marketing.
        </p>
      </>
    ),
  },
  {
    title: '6. Data Retention',
    body: (
      <p>
        Order records (product, quantity, price, and status) are kept for our internal sales history. Since we
        don't collect your name, address, or contact details through this website, there's no such personal
        information in our order records to retain in the first place — that information lives in your WhatsApp
        conversation with us, which you control from your own device.
      </p>
    ),
  },
  {
    title: '7. Your Choices',
    body: (
      <p>
        You can clear your cart at any time from your browser. Since we don't require an account, there's no
        profile to manage — if you'd like us to delete a past conversation or any details you've shared with us
        directly, just let us know on WhatsApp and we'll take care of it.
      </p>
    ),
  },
  {
    title: '8. Security',
    body: (
      <p>
        Our product and order data is hosted on Supabase's managed infrastructure with access restricted to our
        admin team. We never process or store payment card details on this website — all payment is arranged
        directly with you over WhatsApp using UPI, bank transfer, or Cash on Delivery.
      </p>
    ),
  },
  {
    title: '9. Children’s Privacy',
    body: (
      <p>
        This site is intended for use by adults placing orders. If you're under 18, please have a parent or
        guardian assist with ordering.
      </p>
    ),
  },
  {
    title: '10. Changes to This Policy',
    body: (
      <p>
        We may update this Privacy Policy from time to time to reflect changes in how we operate. The "last
        updated" date below reflects the latest revision — continuing to use the site after changes are posted
        means you accept the updated policy.
      </p>
    ),
  },
];

function Privacy() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="border-b border-gray-100">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 sm:py-20 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Legal</p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-900">Privacy Policy</h1>
            <p className="mt-5 text-gray-500 text-base leading-relaxed">
              We collect as little about you as possible. Here's exactly what we do collect, and what we don't.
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
            <h2 className="text-lg font-bold text-gray-900 mb-2">Questions about your data?</h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              Reach out any time — we're happy to explain or delete anything you've shared with us.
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

export default Privacy;
