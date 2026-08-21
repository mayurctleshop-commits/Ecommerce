import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroSlider from '../components/HeroSlider';

function Home() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <main className="relative bg-white">
        <HeroSlider />
      </main>

      <Footer />
    </div>
  );
}

export default Home;