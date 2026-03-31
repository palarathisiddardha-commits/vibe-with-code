/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { ImageGenerator } from './components/ImageGenerator';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#0ff] font-mono p-4 md:p-8 relative overflow-hidden">
      {/* Global CRT Overlays */}
      <div className="crt-overlay"></div>
      <div className="scanline"></div>
      
      <header className="mb-8 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold glitch-text uppercase tracking-tighter">
          Neon_Serpent_OS
        </h1>
        <p className="text-[#f0f] mt-2 tracking-widest text-sm md:text-base">
          SYS.VER.3.1.4 // UNAUTHORIZED_ACCESS_DETECTED
        </p>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* Left Column: Music Player & Stats */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <MusicPlayer />
          
          <div className="border-glitch p-4 hidden lg:block">
            <h3 className="text-[#f0f] border-b border-[#333] pb-1 mb-2">SYS_STATS</h3>
            <ul className="text-xs text-gray-400 space-y-2">
              <li className="flex justify-between"><span>CPU_LOAD:</span> <span className="cyan-text">84%</span></li>
              <li className="flex justify-between"><span>MEM_ALLOC:</span> <span className="cyan-text">0x4F2A</span></li>
              <li className="flex justify-between"><span>NET_UPLINK:</span> <span className="text-red-500 animate-pulse">OFFLINE</span></li>
            </ul>
          </div>
        </div>

        {/* Center Column: Snake Game */}
        <div className="lg:col-span-5 flex justify-center items-start">
          <SnakeGame />
        </div>

        {/* Right Column: Image Generator */}
        <div className="lg:col-span-4 h-[500px] lg:h-auto">
          <ImageGenerator />
        </div>

      </main>
      
      <footer className="mt-12 text-center text-xs text-gray-600 relative z-10">
        <p>END_OF_LINE // TERMINAL_ID: 9X-ALPHA</p>
      </footer>
    </div>
  );
}
