import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { WHATSAPP_NUMBER } from '../lib/constants';

const LAST_UPDATED = 'August 22, 2026';

const sections = [
  {
    title: '1. About These Terms',
    body: (
      <>
        <p>
          These Terms of Service ("Terms") govern your use of the Mayur website and your orders placed through it.
          By browsing this site or placing an order, you agree to these Terms. If you don't agree, please don't use
          the site.
        </p>
        <p>
          This site is for browsing our catalog and starting an order. No account or sign-up is required — orders
          are placed and confirmed directly with our team over WhatsApp.
        </p>
      </>
    ),
  },
  {
    title: '2. Products & Pricing',
    body: (
      <>
        <p>
          All prices are listed in Indian Rupees (₹) and may change at any time without prior notice. Product
          images are for illustration and may vary slightly from the item delivered (packaging, color shade, etc.).
        </p>
        <p>
          We reserve the right to limit order quantities, correct pricing or listing errors, and decline or cancel
          any order at our discretion — for example if a product is mispriced, out of stock, or unavailable in your
          area.
        </p>
      </>
    ),
  },
  {
    title: '3. Placing an Order',
    body: (
      <>
        <p>
          Add items to your cart and select "Send order via WhatsApp" at checkout. This generates an order
          reference and opens WhatsApp with your order details pre-filled, ready to send to us.
        </p>
        <p>
          <strong className="text-gray-900">Your order is not confirmed until our team responds on WhatsApp</strong>{' '}
          and confirms final pricing, stock availability, and delivery details with you directly in the chat.
        </p>
      </>
    ),
  },
  {
    title: '4. Payments',
    body: (
      <p>
        We accept UPI, bank transfer, and Cash on Delivery (available in select locations only). We do not process
        card payments or any payment on this website — all payment details are shared and confirmed directly with
        you over WhatsApp once your order is confirmed.
      </p>
    ),
  },
  {
    title: '5. Delivery',
    body: (
      <>
        <p>
          Once your order is handed over to our courier partner, it typically arrives within 4–7 business days,
          depending on your location. We'll share a tracking ID with you on WhatsApp as soon as it's dispatched.
        </p>
        <p>
          Where shown, the "Estimated Delivery" date on a product page is calculated from the day you view that
          page and is an estimate only — not a guaranteed delivery date. Actual delivery times can vary due to
          courier delays, weather, regional restrictions, or other circumstances outside our control.
        </p>
      </>
    ),
  },
  {
    title: '6. Cancellations, Returns & Refunds',
    body: (
      <p>
        You can cancel your order any time before it ships, and our damage/defect guarantee and per-product refund
        policy cover you after delivery. See our full{' '}
        <Link to="/returns" className="underline text-gray-900 hover:text-gray-700">
          Return, Cancellation &amp; Refund Policy
        </Link>{' '}
        for the details, eligibility conditions, and how to request one.
      </p>
    ),
  },
  {
    title: '7. Out-of-Stock Items',
    body: (
      <p>
        If something in your cart becomes unavailable before your order is confirmed, we'll let you know on
        WhatsApp and suggest similar in-stock alternatives before finalizing your order.
      </p>
    ),
  },
  {
    title: '8. Bulk & Wholesale Orders',
    body: (
      <p>
        For bulk orders, message us on WhatsApp with the items and quantities you need and we'll share special
        pricing and delivery timelines.
      </p>
    ),
  },
  {
    title: '9. Your Information',
    body: (
      <>
        <p>
          Browsing and ordering on this site doesn't require creating an account. Details you share with us — such
          as through the contact form or your order chat — are used only to respond to you and process your order,
          and are never sold to third parties.
        </p>
        <p>
          Your delivery address and payment details are exchanged directly with us over WhatsApp and are not
          collected or stored by this website.
        </p>
      </>
    ),
  },
  {
    title: '10. Intellectual Property',
    body: (
      <p>
        All content on this site — including the Mayur name, logo, product photography, and text — is our property
        or used with permission, and may not be copied, reproduced, or reused without our prior written consent.
      </p>
    ),
  },
  {
    title: '11. Limitation of Liability',
    body: (
      <p>
        This website and its contents are provided "as is." We are not liable for indirect or incidental losses
        arising from your use of the site, delays or issues caused by third-party courier partners, or
        circumstances beyond our reasonable control.
      </p>
    ),
  },
  {
    title: '12. Changes to These Terms',
    body: (
      <p>
        We may update these Terms from time to time to reflect changes to how we operate. The "last updated" date
        below reflects the latest revision — continuing to use the site after changes are posted means you accept
        the updated Terms.
      </p>
    ),
  },
];

function Terms() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="border-b border-gray-100">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 sm:py-20 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Legal</p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-900">Terms of Service</h1>
            <p className="mt-5 text-gray-500 text-base leading-relaxed">
              Please read these terms carefully before using the Mayur website or placing an order with us.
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
            <h2 className="text-lg font-bold text-gray-900 mb-2">Questions about these terms?</h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              Reach out any time — we're happy to clarify anything before or after you order.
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

export default Terms;
