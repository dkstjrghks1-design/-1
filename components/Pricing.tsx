
import React from 'react';

const Pricing: React.FC = () => {
  const tableData = [
    { category: "영업 시간", items: "365일 24시간 상시 운영", price: "연중무휴" },
    { category: "기본 세트", items: "위스키/맥주 + 과일/마른안주", price: "정찰제 적용" },
    { category: "주차 서비스", items: "전 구역 발렛 파킹 지원", price: "무료 주차 가능" },
  ];

  return (
    <section id="pricing" className="py-24 px-6 bg-black">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 gold-gradient italic tracking-tighter uppercase">System & Price</h2>
          <p className="text-white text-lg font-medium mb-2">"더 세련되게, 더 편안하게"</p>
          <p className="text-gray-500 text-sm">하이퍼블릭은 기존 시스템의 장점만을 모아 업그레이드된 고품격 비즈니스 라운지입니다.</p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 border-b border-white/10">
                <th className="py-6 px-8 font-bold gold-gradient uppercase tracking-widest text-xs md:text-sm">구분</th>
                <th className="py-6 px-8 font-bold gold-gradient uppercase tracking-widest text-xs md:text-sm">상세 내용</th>
                <th className="py-6 px-8 font-bold gold-gradient uppercase tracking-widest text-xs md:text-sm">비고</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {tableData.map((row, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-6 px-8 font-bold text-white text-sm md:text-base">{row.category}</td>
                  <td className="py-6 px-8 text-gray-400 text-xs md:text-sm">{row.items}</td>
                  <td className="py-6 px-8 text-[#d4af37] font-medium text-xs md:text-sm whitespace-nowrap">{row.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 p-8 glass-morphism rounded-2xl border border-[#d4af37]/10 text-center">
          <p className="text-gray-300 text-sm md:text-base mb-4 leading-relaxed">
            ※ 상세 가격은 업종 특성상 문의 시 가장 정확하고 저렴한 당일 견적을 안내해 드립니다.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4 mt-8">
             <a href="tel:010-2247-5576" className="inline-flex items-center justify-center gap-2 gold-bg text-black px-12 py-5 rounded-full font-black text-2xl hover:scale-105 transition-all">
               <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
               010-2247-5576
             </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
