import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Terminal, Image as ImageIcon, Loader2 } from 'lucide-react';

export function ImageGenerator() {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setError(null);
    setImageUrl(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [
            { text: `Glitch art, cyberpunk, dark neon aesthetic, cryptic, machine-like: ${prompt}` }
          ]
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1",
            imageSize: "512px"
          }
        }
      });

      let foundImage = false;
      if (response.candidates && response.candidates[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64EncodeString = part.inlineData.data;
            setImageUrl(`data:image/png;base64,${base64EncodeString}`);
            foundImage = true;
            break;
          }
        }
      }

      if (!foundImage) {
        throw new Error("No image data returned from the API.");
      }

    } catch (err: any) {
      console.error("Image generation error:", err);
      setError(err.message || "Failed to generate visual data.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="border-glitch p-4 flex flex-col gap-4 font-mono h-full">
      <h2 className="text-xl cyan-text uppercase tracking-widest border-b border-[#0ff] pb-2 flex items-center gap-2">
        <Terminal size={20} />
        Visual_Synth_v3.1
      </h2>
      
      <form onSubmit={handleGenerate} className="flex flex-col gap-3">
        <div className="relative">
          <span className="absolute left-2 top-2 text-[#f0f]">&gt;</span>
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="INPUT_PROMPT..."
            className="w-full bg-black border border-[#333] text-[#0ff] p-2 pl-6 focus:outline-none focus:border-[#f0f] transition-colors placeholder-gray-700"
            disabled={isGenerating}
          />
        </div>
        <button
          type="submit"
          disabled={isGenerating || !prompt.trim()}
          className="bg-transparent border border-[#0ff] text-[#0ff] p-2 hover:bg-[#0ff] hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest"
        >
          {isGenerating ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 size={16} className="animate-spin" /> PROCESSING...
            </span>
          ) : (
            'EXECUTE_RENDER'
          )}
        </button>
      </form>

      {error && (
        <div className="text-red-500 text-sm border border-red-500 p-2 bg-red-500/10">
          ERR: {error}
        </div>
      )}

      <div className="flex-grow border border-[#333] bg-black/50 flex items-center justify-center relative overflow-hidden min-h-[200px]">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt="Generated visual" 
            className="w-full h-full object-contain relative z-10"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="flex flex-col items-center text-gray-700 gap-2">
            <ImageIcon size={32} />
            <span className="text-xs tracking-widest">AWAITING_INPUT</span>
          </div>
        )}
        
        {/* Scanline overlay for the image container */}
        <div className="absolute inset-0 pointer-events-none z-20 bg-[linear-gradient(rgba(0,255,255,0.05)_1px,transparent_1px)] bg-[length:100%_4px]"></div>
      </div>
    </div>
  );
}
