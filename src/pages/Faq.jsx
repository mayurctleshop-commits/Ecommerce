import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FaqSection from '../components/Faq';

function Faq() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />
      <main className="flex-1">
        <FaqSection />
      </main>
      <Footer showOrderBanner={false} />
    </div>
  );
}

export default Faq;
