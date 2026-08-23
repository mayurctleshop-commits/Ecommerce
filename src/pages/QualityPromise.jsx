import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { WHATSAPP_NUMBER } from '../lib/constants';

const sections = [
  {
    title: '1. What "Quality" Means at Mayureshops',
    body: (
      <p>
        For every product we add, we look for a good balance between four things:{' '}
        <strong className="text-gray-900">quality</strong>, <strong className="text-gray-900">usefulness</strong>,{' '}
        <strong className="text-gray-900">value for money</strong>, and{' '}
        <strong className="text-gray-900">affordability</strong>. A product doesn't need to be the most expensive
        option to be a good one — it needs to genuinely work well for what it's meant to do, at a price that feels
        fair.
      </p>
    ),
  },
  {
    title: '2. How We Choose What We Sell',
    body: (
      <>
        <p>
          We don't list everything that's available to us. Each product on Mayureshops is chosen because we believe it's
          useful, reasonably made for its price point, and something we'd be comfortable recommending — not just
          because it looks good in a photo.
        </p>
        <p>
          If a product doesn't meet that bar, we don't add it, no matter how cheap it is to source. Affordable and
          low-quality are not the same thing to us.
        </p>
      </>
    ),
  },
  {
    title: "3. Affordable Doesn't Mean Compromised",
    body: (
      <p>
        Good quality should not always come with a high price. We keep prices honest by avoiding inflated markups
        and unnecessary middlemen — not by lowering our standards for what we're willing to sell. That's the whole
        idea behind Mayureshops.
      </p>
    ),
  },
  {
    title: "4. What We're Honest About",
    body: (
      <>
        <p>
          We want to be upfront: Mayureshops doesn't manufacture the products we sell, and we don't run our own lab
          testing or issue certifications. If a specific product carries a certification, warranty, or safety
          rating, that will be mentioned on that product's own page — we won't make a blanket claim that doesn't
          hold true for every item we sell.
        </p>
        <p>
          What we do promise is that we personally review each product for usefulness and price-to-value before it
          goes up on the site — that's the standard behind every listing.
        </p>
      </>
    ),
  },
  {
    title: '5. Quality Information on Every Product Page',
    body: (
      <>
        <p>Before you buy, each product page shows the specific details that matter for that item:</p>
        <ul className="list-disc pl-5 flex flex-col gap-1.5">
          <li>Whether it's Refundable or Non-Refundable, and its refund window if applicable</li>
          <li>Estimated delivery time for that product</li>
          <li>A full description and, where relevant, specifications</li>
        </ul>
        <p>
          These vary from product to product, so it's worth checking the product page itself rather than assuming
          — full details are in our{' '}
          <Link to="/returns" className="underline text-gray-900 hover:text-gray-700">
            Return, Cancellation &amp; Refund Policy
          </Link>{' '}
          and{' '}
          <Link to="/order-delivery" className="underline text-gray-900 hover:text-gray-700">
            Order &amp; Delivery
          </Link>{' '}
          pages.
        </p>
      </>
    ),
  },
  {
    title: "6. If Something Isn't Right",
    body: (
      <p>
        If an item arrives damaged, defective, or different from what you ordered, message us on WhatsApp within 48
        hours of delivery — we'll arrange a free replacement or a full refund. This applies to every order,
        regardless of a product's individual refund policy. See our full{' '}
        <Link to="/returns" className="underline text-gray-900 hover:text-gray-700">
          Return, Cancellation &amp; Refund Policy
        </Link>{' '}
        for exact terms.
      </p>
    ),
  },
];

function QualityPromise() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="border-b border-gray-100">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 sm:py-20 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Our Promise</p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-900">Our Quality Promise</h1>
            <p className="mt-5 text-gray-500 text-base leading-relaxed">
              How we think about quality, usefulness, and value — and what we're honest about along the way.
            </p>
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
            <h2 className="text-lg font-bold text-gray-900 mb-2">Have a question about a product's quality?</h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              Message us on WhatsApp before you order — we're happy to answer questions about any product.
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

export default QualityPromise;
