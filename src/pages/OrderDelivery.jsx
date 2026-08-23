import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ChatIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12a9 9 0 11-4.65-7.885L21 3l-1.115 4.65A8.96 8.96 0 0121 12z" />
  </svg>
);

const PackageIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25M21 7.5v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9.75v9.75" />
  </svg>
);

const TruckIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-12h-3.75m3.75 0V4.5m0 2.25v10.5m0-10.5H12M2.25 14.25V6.75c0-.621.504-1.125 1.125-1.125h9.375c.621 0 1.125.504 1.125 1.125v10.5m-13.5-3h13.5" />
  </svg>
);

const CheckIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

const WhatsAppIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const steps = [
  {
    n: '01',
    title: 'Message us on WhatsApp',
    desc: 'Browse our products, then send us the item name, quantity, and your address on WhatsApp. No app installs, no account needed — just chat.',
    Icon: ChatIcon,
    duration: 'Instant',
  },
  {
    n: '02',
    title: 'We pick, pack & confirm',
    desc: 'Our team picks your order, packs it securely, and confirms the final price and delivery details with you right in the chat.',
    Icon: PackageIcon,
    duration: 'Same day',
  },
  {
    n: '03',
    title: 'Handover to our courier partner',
    desc: 'Your package is handed over to our fastest courier partner the same or next business day, with a tracking ID shared on WhatsApp.',
    Icon: TruckIcon,
    duration: '1 Day',
  },
  {
    n: '04',
    title: 'Delivered in 4–7 days',
    desc: 'Sit back and relax — your order arrives at your doorstep within 4 to 7 business days, anywhere we deliver.',
    Icon: CheckIcon,
    duration: '4–7 Days',
  },
];

const stepPositions = [
  { top: 0, left: 0 },
  { top: 150, left: 480 },
  { top: 380, left: 90 },
  { top: 520, left: 500 },
];

function OrderDelivery() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Order &amp; Delivery</p>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-gray-900">
                From a WhatsApp chat to your doorstep.
              </h1>
              <p className="mt-5 text-gray-500 text-base sm:text-lg leading-relaxed max-w-md">
Add products to your cart, and your order is instantly sent to us on WhatsApp with item details, price, and quantity. We confirm everything with you directly and arrange delivery within 4–7 days.
              </p>
              <Link
                to="/products"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white bg-brand-green hover:bg-brand-green-dark rounded-full px-6 py-3.5 transition-colors"
              >
                Browse products
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                </svg>
              </Link>
            </div>

            {/* Chat mockup */}
            <div className="relative max-w-sm mx-auto lg:mx-0 w-full">
              <div className="rounded-3xl border border-gray-100 bg-gray-50 p-5 sm:p-6">
                <div className="flex items-center gap-3 pb-4 mb-4 border-b border-gray-200">
                  <span className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                    <WhatsAppIcon className="w-5 h-5 text-white" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Mayureshops Support</p>
                    <p className="text-xs text-gray-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Online
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="self-start max-w-[85%] bg-white rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm text-gray-700 shadow-sm">
                    Hi! I’d like to order the toy car 
                  </div>
                  <div className="self-end max-w-[85%] bg-gray-900 text-white rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm">
                    Great choice! Your order is confirmed and being packed.
                  </div>
                  <div className="self-end max-w-[85%] bg-gray-900 text-white rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm flex items-center gap-2">
                    <TruckIcon className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    Reaching you in 4–7 days.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">How it works</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Four simple steps, start to finish
            </h2>
          </div>

          {/* Desktop: staggered timeline */}
          <div className="hidden lg:block relative mx-auto" style={{ width: 820, height: 760 }}>
            <svg
              className="absolute inset-0 pointer-events-none"
              width={820}
              height={760}
              viewBox="0 0 820 760"
              fill="none"
            >
              <defs>
                <marker id="stepArrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M0,0 L10,5 L0,10 z" fill="#9ca3af" />
                </marker>
              </defs>
              <path d="M300,85 H630 V148" stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="4 5" markerEnd="url(#stepArrow)" />
              <path d="M480,320 H240 V378" stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="4 5" markerEnd="url(#stepArrow)" />
              <path d="M390,470 H650 V518" stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="4 5" markerEnd="url(#stepArrow)" />
            </svg>

            {steps.map(({ n, title, desc, Icon, duration }, i) => {
              const accent = i === 0 || i === 3;
              return (
                <div
                  key={n}
                  className="absolute flex rounded-2xl overflow-hidden shadow-sm"
                  style={{ top: stepPositions[i].top, left: stepPositions[i].left, width: 300 }}
                >
                  <div className={`w-9 shrink-0 flex items-center justify-center ${accent ? 'bg-emerald-500' : 'bg-gray-900'}`}>
                    <span className="-rotate-90 whitespace-nowrap text-[11px] font-semibold tracking-wide text-white">
                      {duration}
                    </span>
                  </div>
                  <div className={`flex-1 p-5 ${accent ? 'bg-emerald-50' : 'bg-gray-50'}`}>
                    <div className="flex items-center gap-2.5 mb-3">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 flex-shrink-0">
                        <Icon className="w-4 h-4 text-emerald-600" />
                      </span>
                      <h3 className="text-base font-semibold text-gray-900">
                        {parseInt(n, 10)} {title}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile / tablet: stacked list */}
          <div className="flex flex-col gap-5 lg:hidden">
            {steps.map(({ n, title, desc, Icon, duration }, i) => {
              const accent = i === 0 || i === 3;
              return (
                <div key={n} className="flex rounded-2xl overflow-hidden shadow-sm">
                  <div className={`w-9 shrink-0 flex items-center justify-center py-4 ${accent ? 'bg-emerald-500' : 'bg-gray-900'}`}>
                    <span className="-rotate-90 whitespace-nowrap text-[11px] font-semibold tracking-wide text-white">
                      {duration}
                    </span>
                  </div>
                  <div className={`flex-1 p-5 ${accent ? 'bg-emerald-50' : 'bg-gray-50'}`}>
                    <div className="flex items-center gap-2.5 mb-3">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 flex-shrink-0">
                        <Icon className="w-4 h-4 text-emerald-600" />
                      </span>
                      <h3 className="text-base font-semibold text-gray-900">
                        {parseInt(n, 10)} {title}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ teaser */}
        <section className="border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">Still have questions?</h2>
            <p className="mt-3 text-gray-500 text-base leading-relaxed max-w-md mx-auto">
              Check our FAQ for answers on payments, delivery, cancellations, and more.
            </p>
            <Link
              to="/faq"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white bg-brand-green hover:bg-brand-green-dark rounded-full px-6 py-3.5 transition-colors"
            >
              Visit FAQ
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
              </svg>
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

export default OrderDelivery;
