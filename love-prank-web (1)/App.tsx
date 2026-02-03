
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { getSweetMessage } from './services/geminiService';
import confetti from 'canvas-confetti';

const App: React.FC = () => {
  const [isAccepted, setIsAccepted] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [loading, setLoading] = useState(false);
  const [successText, setSuccessText] = useState("I knew it! You're the best! ❤️");
  const noButtonRef = useRef<HTMLButtonElement>(null);

  // Calculate safe initial position
  const getInitialPosition = useCallback(() => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    return {
      x: width / 2 - 40,
      y: height / 2 + 100
    };
  }, []);

  // Movement logic with Safe Zone for Instagram Icon
  const moveNoButton = useCallback(() => {
    const btnWidth = 80;
    const btnHeight = 44;
    const padding = 50;
    const width = window.innerWidth;
    const height = window.innerHeight;

    const maxX = width - btnWidth - padding;
    const maxY = height - btnHeight - padding;

    // Safe zone for Instagram Icon (bottom right corner)
    const instaSafeZone = 120; 

    let newX, newY;
    let attempts = 0;
    
    do {
      newX = Math.max(padding, Math.random() * maxX);
      newY = Math.max(padding, Math.random() * maxY);
      attempts++;
      
      // Check if destination is near the Instagram icon area
      const isNearInsta = newX > (width - instaSafeZone) && newY > (height - instaSafeZone);
      const isTooCloseToCurrent = Math.abs(newX - noButtonPos.x) < 150 && Math.abs(newY - noButtonPos.y) < 150;
      
      if (!isNearInsta && !isTooCloseToCurrent) break;
    } while (attempts < 20);

    setNoButtonPos({ x: newX, y: newY });
  }, [noButtonPos]);

  // Proximity sensor: detect if mouse/finger is getting close
  useEffect(() => {
    if (isAccepted) return;

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      if (!noButtonRef.current) return;
      
      const pointerX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const pointerY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      const rect = noButtonRef.current.getBoundingClientRect();
      const btnCenterX = rect.left + rect.width / 2;
      const btnCenterY = rect.top + rect.height / 2;

      const distance = Math.sqrt(
        Math.pow(pointerX - btnCenterX, 2) + Math.pow(pointerY - btnCenterY, 2)
      );

      // Trigger dodge if pointer is within 120px for extra frustration
      if (distance < 120) {
        moveNoButton();
      }
    };

    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('touchstart', handlePointerMove, { passive: false });

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchstart', handlePointerMove);
    };
  }, [moveNoButton, isAccepted]);

  useEffect(() => {
    setNoButtonPos(getInitialPosition());
  }, [getInitialPosition]);

  const handleYes = async () => {
    setIsAccepted(true);
    setLoading(true);
    
    confetti({
      particleCount: 200,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#ff0000', '#ffff00', '#00ff00', '#0000ff']
    });

    const msg = await getSweetMessage();
    setSuccessText(msg);
    setLoading(false);
  };

  const handleReset = () => {
    setIsAccepted(false);
    setLoading(false);
    setSuccessText("I knew it! You're the best! ❤️");
    setNoButtonPos(getInitialPosition());
  };

  const InstaLink = () => (
    <a 
      href="https://www.instagram.com/_mahfu.z/" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-[1000] group flex flex-col items-center gap-1"
    >
      <div className="bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] p-[1px] rounded-xl shadow-md transform transition-all group-hover:scale-110 group-active:scale-95">
        <div className="bg-white rounded-[10px] p-2">
          <i className="fab fa-instagram text-xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] bg-clip-text text-transparent"></i>
        </div>
      </div>
      <span className="text-[8px] font-black uppercase tracking-widest text-gray-800 opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-sm select-none">
        @_mahfu.z
      </span>
    </a>
  );

  if (isAccepted) {
    return (
      <div className="min-h-screen bg-yellow-400 flex flex-col items-center justify-center p-4 text-center animate-in fade-in zoom-in duration-300 overflow-hidden relative">
        <InstaLink />
        
        <div className="absolute inset-0 pointer-events-none">
           {['🤨', '🤡', '😏', '🤯', '🤭', '🤷‍♂️'].map((emoji, i) => (
             <div 
               key={i} 
               className="absolute animate-bounce text-4xl opacity-50"
               style={{
                 left: `${Math.random() * 90}%`,
                 top: `${Math.random() * 90}%`,
                 animationDuration: `${2 + Math.random() * 2}s`,
                 animationDelay: `${Math.random() * 2}s`
               }}
             >
               {emoji}
             </div>
           ))}
        </div>

        <div className="z-10 bg-white rounded-[3rem] p-8 shadow-[0_30px_0_rgba(0,0,0,0.1)] border-8 border-black max-w-[450px] w-full transform -rotate-2">
          <div className="py-12 flex flex-col items-center justify-center select-none">
            <div className="relative flex items-center justify-center animate-bounce">
                <h1 className="text-black text-8xl font-black tracking-tighter drop-shadow-lg italic">
                  Really
                </h1>
                <div className="flex -ml-4 relative">
                   <span className="text-red-600 text-[12rem] font-black leading-none -rotate-12 translate-y-4 drop-shadow-xl">?</span>
                   <span className="text-red-600 text-[9rem] font-black leading-none rotate-[20deg] translate-y-16 -translate-x-8 drop-shadow-xl">?</span>
                </div>
            </div>
          </div>
          
          <div className="space-y-6 mt-4">
            <div className="space-y-2">
              <h2 className="text-3xl font-black text-black uppercase tracking-widest italic">
                 TRAPPED! 😈
              </h2>
              <p className="text-xl text-gray-800 font-bold bg-yellow-100 py-3 px-6 rounded-full inline-block border-2 border-dashed border-yellow-500">
                {loading ? "Calculating choice probability..." : successText}
              </p>
            </div>

            <button 
              onClick={handleReset}
              className="w-full py-5 bg-black text-white font-black text-2xl rounded-2xl shadow-[0_8px_0_#444] hover:bg-gray-800 active:shadow-none active:translate-y-[8px] transition-all flex items-center justify-center gap-3 uppercase tracking-tighter"
            >
              <i className="fas fa-sync-alt animate-spin-slow"></i>
              RESTART THE TRAP
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full bg-[#fce7f3] flex flex-col items-center justify-center overflow-hidden touch-none">
      <InstaLink />

      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-200 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-rose-200 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="z-10 text-center px-4 -translate-y-16">
        <div className="text-7xl mb-6 animate-bounce">💌</div>
        <h1 className="text-5xl md:text-8xl font-black text-rose-600 mb-16 drop-shadow-sm select-none tracking-tighter">
          Do you love me?
        </h1>
        
        <div className="flex flex-col items-center">
          <button
            onClick={handleYes}
            className="group w-64 py-8 bg-rose-500 hover:bg-rose-600 text-white font-black text-4xl rounded-[2.5rem] shadow-[0_12px_0_#9f1239] hover:shadow-[0_6px_0_#9f1239] hover:translate-y-[6px] active:shadow-none active:translate-y-[12px] transition-all transform animate-pulse-custom"
          >
            YES! <span className="group-hover:inline hidden">💖</span>
          </button>
        </div>
      </div>

      <button
        ref={noButtonRef}
        onPointerDown={(e) => {
           e.preventDefault();
           moveNoButton();
        }}
        onClick={(e) => {
          e.preventDefault();
          moveNoButton();
        }}
        style={{
          position: 'fixed',
          left: `${noButtonPos.x}px`,
          top: `${noButtonPos.y}px`,
          transition: 'all 0.08s ease-out',
          width: '90px',
          height: '50px',
          zIndex: 100,
          visibility: noButtonPos.x === 0 ? 'hidden' : 'visible'
        }}
        className="bg-gray-300 text-gray-500 font-black text-xl rounded-2xl border-b-4 border-gray-400 select-none flex items-center justify-center cursor-not-allowed"
      >
        No
      </button>

      <div className="absolute inset-0 pointer-events-none opacity-20">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i}
            className="absolute animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 4}s`,
              fontSize: `${16 + Math.random() * 24}px`
            }}
          >
            ❤️
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
