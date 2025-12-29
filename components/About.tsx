
import React from 'react';

const About: React.FC = () => {
  const features = [
    {
      title: "강남 최대 규모 & 최신 시설",
      desc: "강남 유앤미 하이퍼블릭은 잠원동 중심가에 위치한 럭셔리 인테리어와 수십 개의 VIP 룸을 갖추고 있습니다.",
      icon: "🏢"
    },
    {
      title: "투명한 정찰제 운영",
      desc: "거품 없는 가격, 강남 유앤미 가격표는 언제나 투명합니다. 안내받은 견적 그대로 추가 비용 없이 즐기세요.",
      icon: "💎"
    },
    {
      title: "압도적인 매니저 라인업",
      desc: "강남 하이퍼블릭 유앤미에는 매일 150명 이상의 엄선된 매니저들이 출근하여 최고의 수질을 보장합니다.",
      icon: "✨"
    },
    {
      title: "1:1 밀착 케어 시스템",
      desc: "춘봉부장이 직접 입장부터 퇴장까지 불편함 없으시도록 책임지고 끝까지 서포트하는 유앤미만의 시스템입니다.",
      icon: "🤝"
    }
  ];

  return (
    <section id="about" className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 italic tracking-tight">WHY <span className="gold-gradient text-shadow">GANGNAM YOU & ME?</span></h2>
          <div className="w-20 h-1 gold-bg mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            비싼 가격, 불투명한 시스템에 지치셨나요? **강남 유앤미 하이퍼블릭**은 다릅니다.<br className="hidden md:block" />
            잠원동 유앤미에서만 느낄 수 있는 압도적인 퀄리티와 정직한 서비스를 경험하십시오.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="glass-morphism p-8 rounded-3xl group hover:border-[#d4af37]/40 transition-all duration-500 flex flex-col items-center text-center">
              <div className="text-5xl mb-6 grayscale group-hover:grayscale-0 transition-all">{f.icon}</div>
              <h3 className="text-lg font-bold mb-4 text-white min-h-[3rem] flex items-center">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
