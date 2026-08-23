import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhyChooseMayurSection from '../components/WhyChooseMayur';

function WhyChooseMayur() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />
      <main className="flex-1">
        <WhyChooseMayurSection />
      </main>
      <Footer />
    </div>
  );
}

export default WhyChooseMayur;
