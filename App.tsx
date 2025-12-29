
import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Pricing from './components/Pricing';
import Gallery from './components/Gallery';
import TrustMessage from './components/TrustMessage';
import SEOSection from './components/SEOSection';
import Contact from './components/Contact';
import FloatingCTA from './components/FloatingCTA';
import Navbar from './components/Navbar';
import AIConcierge from './components/AIConcierge';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative bg-[#0a0a0a]">
      <Navbar isScrolled={isScrolled} />
      
      <main className="flex-grow">
        <Hero />
        <About />
        <Pricing />
        <Gallery />
        <TrustMessage />
        <SEOSection />
        <Contact />
      </main>

      <footer className="bg-black py-16 px-4 border-t border-white/10 mb-20 md:mb-0">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl font-bold gold-gradient mb-4 italic uppercase tracking-widest">GANGNAM YOU & ME</h2>
          <p className="text-gray-400 text-sm mb-6 leading-relaxed">
            강남 유앤미 하이퍼블릭 전문 예약 센터<br />
            서울특별시 서초구 잠원동 18-9 | 최상의 발렛 주차 시설 완비<br />
            실시간 예약 문의: <a href="tel:010-2247-5576" className="text-white font-bold hover:text-[#d4af37] transition-colors underline decoration-[#d4af37]/30">010-2247-5576</a>
          </p>
          <p className="text-gray-600 text-[10px] mb-8">Copyright © 2024 강남 유앤미 하이퍼블릭. All rights reserved.</p>
          <div className="max-w-2xl mx-auto p-4 border border-white/5 rounded-xl bg-white/[0.02]">
            <p className="text-[10px] text-gray-500 leading-relaxed uppercase tracking-tighter">
              본 사이트는 성인 전용 콘텐츠를 포함하고 있을 수 있으며, 만 19세 미만의 청소년의 출입을 금합니다. 
              강남 하이퍼블릭 유앤미는 법규를 준수하며 건전한 예약 문화를 선도합니다.
            </p>
          </div>
        </div>
      </footer>

      {/* AI Concierge for interactive FAQ */}
      <AIConcierge />
      
      {/* Mobile Floating Buttons */}
      <FloatingCTA />
    </div>
  );
};

export default App;
