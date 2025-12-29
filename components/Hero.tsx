
import React from 'react';
import NanoImage from './NanoImage';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Overlay with AI Generated Image */}
      <div className="absolute inset-0 z-0">
        <NanoImage 
          prompt="Wide cinematic shot of an ultra-luxurious VIP lounge in Gangnam, dark marble floors, golden glowing lights, premium atmosphere, sleek and modern."
          alt="Luxury Lounge Background"
          aspectRatio="16:9"
          className="w-full h-full opacity-30 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-[#0a0a0a]/90 to-[#0a0a0a]"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-block px-4 py-1 mb-6 border border-[#d4af37]/30 rounded-full bg-[#d4af37]/10">
          <span className="text-xs gold-gradient font-bold tracking-widest uppercase">Gangnam No.1 Premium HyperPublic</span>
        </div>
        
        <h1 className="text-4xl md:text-7xl font-black mb-6 leading-tight">
          강남의 밤, <br />
          <span className="gold-gradient">그 이상의 가치</span><br />
          <span className="text-2xl md:text-4xl font-light">유앤미 하이퍼블릭</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed font-light">
          압도적인 규모, 검증된 퀄리티.<br />
          강남 No.1 유앤미에서만 누릴 수 있는 <br className="md:hidden" /> 고품격 서비스를 약속드립니다.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <div className="glass-morphism px-8 py-6 rounded-2xl border-2 border-[#d4af37]/20 flex flex-col items-center w-full max-w-sm">
            <span className="text-sm text-gray-400 mb-1 font-medium">춘봉부장 실시간 대기 중</span>
            <span className="text-3xl font-black tracking-wider mb-4 gold-gradient">010.2247.5576</span>
            <div className="flex gap-3 w-full">
              <a href="tel:010-2247-5576" className="flex-1 gold-bg text-black px-4 py-4 rounded-xl font-black text-lg hover:opacity-90 transition-all flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
                즉시 전화 문의
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 animate-bounce">
          <a href="#about" className="text-gray-500 flex flex-col items-center">
            <span className="text-[10px] uppercase tracking-widest mb-2">Scroll Down</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
