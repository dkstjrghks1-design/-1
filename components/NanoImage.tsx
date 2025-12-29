
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

interface NanoImageProps {
  prompt: string;
  alt: string;
  className?: string;
  aspectRatio?: "1:1" | "3:4" | "4:3" | "9:16" | "16:9";
}

const NanoImage: React.FC<NanoImageProps> = ({ prompt, alt, className, aspectRatio = "1:1" }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const generateImage = async () => {
      try {
        setLoading(true);
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
            parts: [{ text: `A high-end, luxury photo for a premium Gangnam nightlife lounge called 'You & Me'. Style: Cinematic, ultra-realistic, 8k, black and gold theme, sophisticated. Subject: ${prompt}` }],
          },
          config: {
            imageConfig: {
              aspectRatio: aspectRatio,
            },
          },
        });

        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64Data = part.inlineData.data;
            setImageUrl(`data:image/png;base64,${base64Data}`);
            break;
          }
        }
      } catch (err) {
        console.error("Image generation failed:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    generateImage();
  }, [prompt, aspectRatio]);

  if (loading) {
    return (
      <div className={`${className} bg-neutral-900 animate-pulse flex items-center justify-center border border-white/5`}>
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[#d4af37] border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest">Generating Luxury...</span>
        </div>
      </div>
    );
  }

  if (error || !imageUrl) {
    return (
      <div className={`${className} bg-neutral-900 flex items-center justify-center border border-red-500/20`}>
        <span className="text-[10px] text-red-500 uppercase tracking-widest">Image unavailable</span>
      </div>
    );
  }

  return (
    <img src={imageUrl} alt={alt} className={`${className} object-cover`} loading="lazy" />
  );
};

export default NanoImage;
