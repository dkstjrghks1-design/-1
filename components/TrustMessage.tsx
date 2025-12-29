
import React from 'react';

const TrustMessage: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#0a0a0a] to-black">
      <div className="max-w-4xl mx-auto">
        <div className="glass-morphism p-8 md:p-16 rounded-[3rem] relative overflow-hidden border border-[#d4af37]/20">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <svg className="w-32 h-32 text-[#d4af37]" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017V14H17.017C15.9124 14 15.017 13.1046 15.017 12V9C15.017 7.89543 15.9124 7 17.017 7H20.017V10H18.017V12H20.017C21.1216 12 22.017 12.8954 22.017 14V18C22.017 19.1046 21.1216 20 20.017 20H17.017C15.3601 20 14.017 21 14.017 21ZM2 21L2 18C2 16.8954 2.89543 16 4 16H7V14H5C3.89543 14 3 13.1046 3 12V9C3 7.89543 3.89543 7 5 7H8V10H6V12H8C9.10457 12 10 12.8954 10 14V18C10 19.1046 9.10457 20 8 20H5C3.34315 20 2 21 2 21Z"/></svg>
          </div>
          
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-8 gold-gradient italic leading-tight">
              "믿음과 신뢰로 모시는 유앤미 춘봉부장입니다."
            </h3>
            
            <div className="space-y-6 text-gray-300 font-light leading-relaxed md:text-lg">
              <p>
                강남에는 수많은 곳이 있지만, 다시 찾게 되는 곳은 오직 <span className="text-white font-bold">'유앤미'</span>뿐입니다.
              </p>
              <p>
                저를 믿고 찾아주시는 만큼, <span className="text-[#d4af37] font-medium underline underline-offset-4">최고의 수질과 정직한 견적</span>으로 보답하겠습니다.
                귀한 발걸음이 헛되지 않도록 최선을 다해 모시겠습니다.
              </p>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="w-16 h-16 rounded-full gold-bg flex items-center justify-center font-black text-black text-xl">
                춘
              </div>
              <div>
                <p className="text-white font-bold text-xl mb-1">춘봉부장 <span className="text-sm font-normal text-gray-400 ml-2">Reservation Manager</span></p>
                <p className="gold-gradient text-sm font-bold tracking-widest uppercase">Gangnam You & Me Representative</p>
              </div>
            </div>

            <div className="mt-12">
               <a href="tel:010-2247-5576" className="inline-block bg-white text-black px-10 py-4 rounded-xl font-black hover:bg-gray-200 transition-colors shadow-xl text-lg">
                 [ 지금 바로 전화로 실시간 현황 문의하기 ]
               </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustMessage;
