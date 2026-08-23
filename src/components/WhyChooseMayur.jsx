import { Link } from 'react-router-dom';
import { WHATSAPP_NUMBER } from '../lib/constants';

const WhatsAppIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const TagIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
  </svg>
);

const SparkleIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.456-2.456L14.25 6l1.035-.259a3.375 3.375 0 002.456-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
  </svg>
);

const ShieldCheckIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286z" />
  </svg>
);

const HeartIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
  </svg>
);

const ChatIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12a9 9 0 11-4.65-7.885L21 3l-1.115 4.65A8.96 8.96 0 0121 12z" />
  </svg>
);

const CursorIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM12 2.25V4.5m5.834.166l-1.591 1.591M20.25 10.5H18M7.757 6.257L6.166 4.666M4.5 10.5H2.25" />
  </svg>
);

// Same six reasons as before, unchanged in meaning and order.
const reasons = [
  {
    Icon: TagIcon,
    title: 'Quality at affordable prices',
    desc: "Good quality shouldn't always come with a high price. We keep our prices honest and budget-friendly, without cutting corners on quality.",
  },
  {
    Icon: SparkleIcon,
    title: 'Carefully selected products',
    desc: "We don't list everything — we pick products we'd actually be happy to use ourselves, based on how well they're made, not just how they look in a photo.",
  },
  {
    Icon: ShieldCheckIcon,
    title: 'Honest, customer-friendly shopping',
    desc: 'No inflated markups, no unnecessary middlemen, and no fine-print surprises. What you see is what you get.',
  },
  {
    Icon: HeartIcon,
    title: 'Useful for everyday life',
    desc: 'We focus on products that are genuinely useful — things people reach for and use, not items that just look good sitting on a shelf.',
  },
  {
    Icon: ChatIcon,
    title: 'Real support on WhatsApp',
    desc: 'Every order and every question is handled by a real person on WhatsApp — no chatbots, no ticket queues, no automated checkout.',
  },
  {
    Icon: CursorIcon,
    title: 'Simple, convenient shopping',
    desc: 'Browse, add to cart, and send your order on WhatsApp. No account to create, no complicated checkout — just a quick chat.',
  },
];

// Same three destinations as before (unchanged routes) — category + desc
// are new, added only to support the editorial list presentation below.
const trustLinks = [
  { to: '/quality-promise', category: 'Quality', label: 'Our Quality Promise', desc: "How we choose what's good enough to sell." },
  { to: '/returns', category: 'Policy', label: 'Return & Refund Policy', desc: 'Simple, honest terms if something isn\'t right.' },
  { to: '/order-delivery', category: 'Process', label: 'How Ordering Works', desc: 'From a WhatsApp message to your doorstep.' },
];

// Content only — no Navbar/Footer here, so this can be reused both as its
// own page (pages/WhyChooseMayur.jsx) and embedded as a section on other
// pages (e.g. Home) without ever duplicating the site chrome. Same pattern
// as components/Faq.jsx + pages/Faq.jsx.
function WhyChooseMayur() {
  return (
    <div className="bg-white">
      {/* 1. Hero — asymmetric editorial layout, no decorative chrome */}
      <section className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-6">Why Mayureshops</p>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 leading-[1.05]">
                Good products.
                <br />
                Better prices.
                <br />
                No compromise.
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pt-16">
              <p className="text-base sm:text-lg text-gray-500 leading-relaxed">
                Mayureshops exists on one idea: quality and affordability aren't opposites. We pick products that earn
                their place — useful, well-made, and priced fairly.
              </p>
              <div className="mt-8 flex flex-col gap-3.5 border-t border-gray-100 pt-6">
                {[
                  { n: '01', label: 'Products checked before they\'re listed' },
                  { n: '02', label: 'Honest pricing, no inflated markups' },
                  { n: '03', label: 'A real person on WhatsApp, every order' },
                ].map(({ n, label }) => (
                  <div key={n} className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-gray-300">{n}</span>
                    <span className="text-sm text-gray-600">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand philosophy — same asymmetric split, no decorative quote mark */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">Why we exist</p>
          </div>
          <div className="lg:col-span-9">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight leading-tight max-w-2xl">
              Premium shouldn't mean expensive.
            </h2>
            <p className="mt-8 text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl">
              We noticed that affordable products often didn't feel premium or offer good quality — so we set out
              to change that.
            </p>
            <p className="mt-4 text-base text-gray-500 leading-relaxed max-w-2xl">
              Mayureshops exists to offer good-quality, useful products at prices that don't ask you to compromise. Every
              product we add is picked with that one idea in mind.
            </p>
          </div>
        </div>
      </section>

      {/* 3. The Mayur difference — a numbered editorial list, not cards */}
      <section className="bg-gray-50 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-3">The Mayureshops difference</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Here's why customers choose Mayureshops
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-14 border-t border-gray-200">
            {reasons.map(({ Icon, title, desc }, i) => (
              <div key={title} className="group flex gap-5 py-8 border-b border-gray-200">
                <div className="shrink-0 flex flex-col items-center gap-3 pt-0.5">
                  <span className="font-mono text-xs text-gray-400">{String(i + 1).padStart(2, '0')}</span>
                  <Icon className="w-4 h-4 text-gray-400 transition-transform duration-200 group-hover:-translate-y-0.5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-gray-900 mb-1.5">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed max-w-md">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Visual statement — quiet, no decorative dividers */}
      <section className="bg-black py-20 sm:py-28">
        <div className="max-w-2xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Affordable doesn't have to feel ordinary.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-gray-400 max-w-lg mx-auto">
            Every product on Mayureshops is picked to hold up to that standard — not just to be cheap.
          </p>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
            Quality · Value · Simplicity
          </p>
        </div>
      </section>

      {/* 5. Trust / proof — editorial navigation rows */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="max-w-xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">See what we stand for.</h2>
        </div>
        <div className="flex flex-col border-t border-gray-100">
          {trustLinks.map(({ to, category, label, desc }) => (
            <Link
              key={to}
              to={to}
              className="group flex items-center justify-between gap-6 py-6 sm:py-7 border-b border-gray-100 transition-colors hover:bg-gray-50 -mx-5 sm:-mx-8 px-5 sm:px-8"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-1.5">
                  {category}
                </p>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900">{label}</h3>
                <p className="mt-1 text-sm text-gray-500">{desc}</p>
              </div>
              <span className="shrink-0 text-gray-300 text-xl transition-all duration-200 group-hover:text-gray-900 group-hover:translate-x-1">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="max-w-3xl mx-auto px-5 sm:px-8 py-20 sm:py-28 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
          Find something worth buying.
        </h2>
        <p className="mt-4 text-base sm:text-lg text-gray-500 max-w-md mx-auto leading-relaxed">
          Explore products selected for quality, usefulness, and everyday value.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-black hover:bg-gray-800 rounded-full px-7 py-3.5 transition-colors"
          >
            Explore Products →
          </Link>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 border border-gray-200 hover:border-gray-400 rounded-full px-7 py-3.5 transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}

export default WhyChooseMayur;
