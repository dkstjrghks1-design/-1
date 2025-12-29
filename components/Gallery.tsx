
import React from 'react';
import NanoImage from './NanoImage';

const Gallery: React.FC = () => {
  const images = [
    { prompt: "Luxurious VIP private room inside a premium Korean club, dark leather sofas, gold trim, private champagne table, high-end atmosphere.", tag: "VIP PRIVATE" },
    { prompt: "Modern luxury interior design of a high-end lounge, cinematic lighting, black marble walls with golden accents, sophisticated furniture.", tag: "LUXURY INTERIOR" },
    { prompt: "Interior of a premium business meeting room in a luxury club, private and quiet, elegant wooden table, sophisticated vibe.", tag: "BUSINESS ROOM" },
    { prompt: "Close up of high-end mood lighting and luxury champagne bottles in a dark bar, gold glow, cinematic bokeh effect.", tag: "MOOD LIGHTING" },
    { prompt: "A sleek premium bar counter in a luxury Gangnam club, expert bartenders, backlit gold shelves with expensive bottles.", tag: "PREMIUM BAR" },
    { prompt: "Grand entrance of a luxury high-end club in Gangnam, golden door, red carpet, elite atmosphere, dramatic lighting.", tag: "GRAND ENTRANCE" },
  ];

  return (
    <section id="gallery" className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 uppercase tracking-tighter">LUXURY <span className="gold-gradient">SPACE</span></h2>
          <p className="text-gray-400 font-light max-w-2xl mx-auto">
            품격 있는 비즈니스와 프라이빗한 모임을 위한 최적의 공간<br />
            비즈니스 접대부터 생일 파티까지, 모든 순간을 특별하게 만듭니다.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
          {images.map((img, i) => (
            <div key={i} className="relative aspect-[4/3] overflow-hidden group rounded-lg border border-white/5 bg-neutral-900">
              <NanoImage 
                prompt={img.prompt}
                alt={img.tag}
                className="w-full h-full transition-transform duration-1000 group-hover:scale-110"
                aspectRatio="4:3"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold tracking-widest text-[10px] md:text-xs border-b border-[#d4af37] pb-1 uppercase">
                  {img.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 p-8 text-center bg-white/[0.03] rounded-3xl border border-white/5">
          <p className="text-gray-400 italic mb-0">
            "사진보다 실물이 훨씬 압권입니다. 강남 최고의 시설, 직접 확인하세요."
          </p>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
