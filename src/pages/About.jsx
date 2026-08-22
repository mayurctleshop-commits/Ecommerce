import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { WHATSAPP_NUMBER } from '../lib/constants';

const WhatsAppIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const SparkleIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.456-2.456L14.25 6l1.035-.259a3.375 3.375 0 002.456-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
  </svg>
);

const TagIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
  </svg>
);

const UsersIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
  </svg>
);

const values = [
  {
    Icon: TagIcon,
    title: 'Honest Pricing',
    desc: "Premium doesn't have to mean expensive. We keep things affordable and budget-friendly, without cutting corners on quality.",
  },
  {
    Icon: SparkleIcon,
    title: 'Quality First',
    desc: "Every product we list is picked for how well it's made — not just how it looks in a photo.",
  },
  {
    Icon: UsersIcon,
    title: 'Made for Everyone',
    desc: "Good products shouldn't be a luxury reserved for a few. We're here to make quality accessible to everyone.",
  },
];

function About() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="border-b border-gray-100">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16 sm:py-20 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Our Story</p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-900">About Mayur</h1>
            <p className="mt-5 text-gray-500 text-base sm:text-lg leading-relaxed">
              Quality products shouldn't come with a premium price tag. Here's why we exist.
            </p>
          </div>
        </section>

        {/* Journey */}
        <section className="max-w-3xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <p className="text-xl sm:text-2xl font-semibold text-gray-900 leading-snug">
            Our journey started with a simple problem: premium-quality products were often out of reach for people
            looking for affordable prices.
          </p>
          <p className="mt-6 text-base text-gray-600 leading-relaxed">
            So we set out to fix that — offering high-quality, premium products at prices that don't ask you to
            compromise. No inflated markups, no unnecessary middlemen — just products we'd be happy to use
            ourselves, priced fairly.
          </p>
          <p className="mt-4 text-base text-gray-600 leading-relaxed">
            Our goal is simple: make quality products accessible to everyone, without compromising on quality.
            That idea is still what guides every product we add to Mayur today.
          </p>
        </section>

        {/* Values */}
        <section className="bg-gray-50 py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-xl mx-auto mb-12">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">What we stand for</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                The principles behind every product
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
              {values.map(({ Icon, title, desc }) => (
                <div key={title} className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-7">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gray-900 text-white mb-4">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How we work */}
        <section className="max-w-3xl mx-auto px-5 sm:px-8 py-16 sm:py-20 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            No storefront, no chatbots — just us
          </h2>
          <p className="mt-4 text-base text-gray-500 leading-relaxed max-w-xl mx-auto">
            Every order on Mayur is confirmed by a real person on WhatsApp, not an automated checkout. It keeps
            things personal, keeps our costs (and your prices) honest, and means there's always someone to talk to
            if something needs sorting out.
          </p>
          <Link
            to="/order-delivery"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-gray-600 transition-colors underline underline-offset-4"
          >
            See how ordering works →
          </Link>
        </section>

        {/* CTA */}
        <section className="max-w-3xl mx-auto px-5 sm:px-8 pb-16 sm:pb-20">
          <div className="bg-gray-950 rounded-3xl p-8 sm:p-10 text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-white">Come see what we've picked out</h2>
            <p className="mt-2 text-sm text-gray-400 max-w-sm mx-auto">
              Quality products, honest prices, and a real person on the other end of every order.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 bg-white hover:bg-gray-100 rounded-full px-6 py-3 transition-colors"
              >
                Browse Products
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white border border-white/20 hover:bg-white/10 rounded-full px-6 py-3 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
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

export default About;
