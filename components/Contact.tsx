
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-black relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl font-bold mb-8 gold-gradient uppercase tracking-tighter">CONTACT US</h2>
            
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 gold-bg rounded-2xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2">Location</h4>
                  <p className="text-gray-400 font-light leading-relaxed">
                    서울특별시 서초구 잠원동 18-9<br />
                    (신사역 인근 | 발렛파킹 상시 대기)
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 gold-bg rounded-2xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2">Reservation</h4>
                  <p className="text-gray-400 font-light mb-1">24시간 언제든 친절하게 상담해드립니다.</p>
                  <p className="text-3xl font-black text-white tracking-widest">010-2247-5576</p>
                  <p className="text-[#d4af37] font-bold mt-2">춘봉부장</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-3xl bg-gray-900">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3164.551624560731!2d127.01861931531032!3d37.51851997980753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca3e7f9a1f1a1%3A0x7d8a6e6b5e5e5e5e!2z7ISc7Jq47Yq567OE7IucIOyEnOy0iOq1rCDsnqDrm6Trj5kgMTgtOQ!5e0!3m2!1sko!2skr!4v1620000000000!5m2!1sko!2skr" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }} 
                allowFullScreen={true} 
                loading="lazy"
                title="Google Maps"
              ></iframe>
            </div>
            <div className="mt-6 flex gap-3 justify-center md:justify-start">
               <a href="https://map.naver.com/v5/search/%EC%84%9C%EC%9A%B8%EC%8B%9C%20%EC%84%9C%EC%B4%88%EA%B5%AC%20%EC%9E%A0%EC%9B%90%EB%8F%99%2018-9" target="_blank" rel="noreferrer" className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-xs font-bold transition-all">네이버 지도</a>
               <a href="https://map.kakao.com/?q=%EC%84%9C%EC%9A%B8%EC%8B%9C%20%EC%84%9C%EC%B4%88%EA%B5%AC%20%EC%9E%A0%EC%9B%90%EB%8F%99%2018-9" target="_blank" rel="noreferrer" className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-xs font-bold transition-all">카카오 맵</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
