
import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";

const AIConcierge: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: '반갑습니다! 강남 유앤미 하이퍼블릭 AI 컨시어지입니다. 춘봉부장이 성심성의껏 모시겠습니다. 궁금한 점이 있으신가요? (가격, 시스템, 예약 방법 등)' }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!query.trim() || loading) return;

    const userMsg = query;
    setQuery("");
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `당신은 '강남 유앤미 하이퍼블릭'의 유능한 AI 마담(컨시어지)입니다. 다음 고객의 질문에 대해 화류계 특유의 친근하면서도 정중하고 에너지 넘치는 말투로 대답하세요. 
        
        핵심 정보: 
        - 위치: 서울특별시 서초구 잠원동 18-9 (신사역 인근)
        - 담당자: 춘봉부장
        - 특징: 강남 최대 규모, 최신 인테리어, 확실한 정찰제, 압도적 수질.
        - 서비스: 하이퍼블릭 시스템 (맥주 무제한, 고급 안주, 위스키 세트 등)
        - 예약 연락처: 010-2247-5576
        
        중요 지침: 카카오톡 상담은 더 이상 지원하지 않으므로 무조건 전화 문의(010-2247-5576)로 유도하세요.
        
        질문: ${userMsg}`,
        config: {
          temperature: 0.9,
          maxOutputTokens: 300,
        }
      });

      setMessages(prev => [...prev, { role: 'ai', text: response.text || "죄송합니다, 잠시 오류가 발생했습니다. 춘봉부장에게 직접 전화 문의 부탁드려요!" }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: "네트워크가 잠시 불안정합니다. 전화 주시면 시원하게 상담 도와드릴게요!" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-50 md:bottom-10">
      {isOpen ? (
        <div className="w-80 md:w-96 glass-morphism rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-[#d4af37]/30">
          <div className="gold-bg p-4 flex justify-between items-center">
            <h3 className="text-black font-black text-sm">24H AI 컨시어지</h3>
            <button onClick={() => setIsOpen(false)} className="text-black hover:bg-black/10 rounded-full p-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          
          <div className="h-80 overflow-y-auto p-4 space-y-4 bg-black/40">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-xs md:text-sm ${m.role === 'user' ? 'bg-[#d4af37] text-black font-bold' : 'bg-white/10 text-gray-200'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white/5 px-4 py-2 rounded-2xl text-[10px] text-gray-500 animate-pulse">
                  춘봉부장이 생각 중입니다...
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-white/10 flex gap-2">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="궁금한 점을 물어보세요"
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-[#d4af37]"
            />
            <button 
              onClick={handleSend}
              className="gold-bg text-black p-2 rounded-xl"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/></svg>
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 md:w-16 md:h-16 gold-bg rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform relative group"
        >
          <div className="absolute -top-12 right-0 bg-white text-black px-3 py-1 rounded-lg text-[10px] font-black whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
            실시간 전화상담
          </div>
          <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd"/></svg>
        </button>
      )}
    </div>
  );
};

export default AIConcierge;
