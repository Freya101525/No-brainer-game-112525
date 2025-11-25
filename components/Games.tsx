import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coins, Trophy, RotateCcw, PartyPopper } from 'lucide-react';

interface GamesProps {
  credits: number;
  onUpdateCredits: (newCredits: number) => void;
  lang: 'English' | '繁體中文';
}

// --- Slot Machine Components ---
const SYMBOLS = ['🌸', '🌹', '🌻', '🌺', '🌷', '💎'];
const PAYOUTS: Record<string, number> = {
  '🌸': 20, '🌹': 30, '🌻': 40, '🌺': 50, '🌷': 60, '💎': 500
};

const SlotMachine: React.FC<GamesProps> = ({ credits, onUpdateCredits, lang }) => {
  const [reels, setReels] = useState(['🌸', '🌸', '🌸']);
  const [spinning, setSpinning] = useState(false);
  const [message, setMessage] = useState('');
  const cost = 20;

  const spin = async () => {
    if (credits < cost) {
      setMessage(lang === 'English' ? "Not enough credits!" : "代幣不足！");
      return;
    }

    onUpdateCredits(credits - cost);
    setSpinning(true);
    setMessage('');

    // Simulate spinning effect
    let interval: any;
    let counter = 0;
    
    await new Promise<void>(resolve => {
        interval = setInterval(() => {
            setReels(prev => prev.map(() => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]));
            counter++;
            if (counter > 15) {
                clearInterval(interval);
                resolve();
            }
        }, 100);
    });

    // Final result
    const newReels = [
      SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
    ];
    setReels(newReels);
    setSpinning(false);

    // Check Win
    if (newReels[0] === newReels[1] && newReels[1] === newReels[2]) {
      const winAmount = PAYOUTS[newReels[0]];
      onUpdateCredits(credits - cost + winAmount);
      setMessage(lang === 'English' ? `WIN! +${winAmount}` : `中獎！ +${winAmount}`);
    } else if (newReels[0] === newReels[1] || newReels[1] === newReels[2] || newReels[0] === newReels[2]) {
       // Small consolation win for 2 matching
       const winAmount = 5;
       onUpdateCredits(credits - cost + winAmount);
       setMessage(lang === 'English' ? `Mini Win! +${winAmount}` : `小獎！ +${winAmount}`);
    } else {
      setMessage(lang === 'English' ? "Try Again" : "再接再厲");
    }
  };

  return (
    <div className="bg-gradient-to-b from-purple-800 to-indigo-900 p-6 rounded-2xl shadow-xl border-4 border-yellow-500 max-w-md mx-auto relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none"></div>
      <h3 className="text-2xl font-bold text-yellow-400 text-center mb-4 flex items-center justify-center gap-2">
        <PartyPopper /> JackSlot Flow
      </h3>
      
      <div className="flex gap-2 justify-center mb-6 bg-black/30 p-4 rounded-xl backdrop-blur-sm">
        {reels.map((symbol, i) => (
          <div key={i} className="w-20 h-24 bg-white rounded-lg flex items-center justify-center text-5xl shadow-inner border-2 border-gray-300">
            <motion.div
               animate={spinning ? { y: [0, -20, 0] } : {}}
               transition={{ repeat: spinning ? Infinity : 0, duration: 0.2 }}
            >
              {symbol}
            </motion.div>
          </div>
        ))}
      </div>

      <div className="text-center mb-4 min-h-[1.5rem] font-bold text-white text-lg">
        {message}
      </div>

      <button
        onClick={spin}
        disabled={spinning}
        className="w-full py-3 bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-400 hover:to-orange-500 text-white font-black text-xl rounded-full shadow-lg transform active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed border-b-4 border-orange-800"
      >
        {spinning ? (lang === 'English' ? "SPINNING..." : "旋轉中...") : (lang === 'English' ? `SPIN (20)` : `旋轉 (20)`)}
      </button>
    </div>
  );
};

// --- Wheel Components ---
const SEGMENTS = [
  { label: '10', value: 10, color: '#4ADE80' },
  { label: '0', value: 0, color: '#EF4444' },
  { label: '50', value: 50, color: '#3B82F6' },
  { label: 'JACKPOT', value: 200, color: '#F59E0B' },
  { label: '20', value: 20, color: '#A855F7' },
  { label: '0', value: 0, color: '#EF4444' },
  { label: '100', value: 100, color: '#EC4899' },
  { label: '0', value: 0, color: '#EF4444' },
];

const WheelPicker: React.FC<GamesProps> = ({ credits, onUpdateCredits, lang }) => {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const cost = 50;

  const spinWheel = () => {
    if (credits < cost) {
      setResult(lang === 'English' ? "Not enough credits!" : "代幣不足！");
      return;
    }

    onUpdateCredits(credits - cost);
    setSpinning(true);
    setResult(null);

    // Calculate rotation
    // Need to rotate at least 3 times (1080) + random segment
    const segmentAngle = 360 / SEGMENTS.length;
    const randomSegmentIndex = Math.floor(Math.random() * SEGMENTS.length);
    // Align the needle (top) with the segment. top is 270deg in standard circle, but CSS rotate is clockwise.
    // Let's just add random large rotation.
    const extraRot = 1440 + (360 - (randomSegmentIndex * segmentAngle)); 
    const newRotation = rotation + extraRot;

    setRotation(newRotation);

    setTimeout(() => {
      setSpinning(false);
      const won = SEGMENTS[randomSegmentIndex].value;
      if (won > 0) {
        onUpdateCredits(credits - cost + won);
        setResult(lang === 'English' ? `Won ${won}!` : `獲得 ${won}！`);
      } else {
        setResult(lang === 'English' ? "Too bad..." : "可惜了...");
      }
    }, 4000); // Animation duration
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 to-black p-6 rounded-2xl shadow-xl border-4 border-blue-500 max-w-md mx-auto flex flex-col items-center">
      <h3 className="text-2xl font-bold text-blue-400 text-center mb-4 flex items-center gap-2">
        <RotateCcw /> Luck Wheel
      </h3>

      <div className="relative w-64 h-64 mb-6">
        {/* Pointer */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 w-8 h-10 bg-red-600 rounded-b-full shadow-md border-2 border-white"></div>
        
        {/* Wheel */}
        <div 
            className="w-full h-full rounded-full border-4 border-white shadow-2xl overflow-hidden transition-transform cubic-bezier(0.2, 0.8, 0.2, 1)"
            style={{ 
                transform: `rotate(${rotation}deg)`,
                transitionDuration: spinning ? '4s' : '0s'
            }}
        >
            <svg viewBox="0 0 100 100" className="w-full h-full">
                {SEGMENTS.map((seg, i) => {
                    const angle = 360 / SEGMENTS.length;
                    // Create path for segment
                    const startAngle = (i * angle) * Math.PI / 180;
                    const endAngle = ((i + 1) * angle) * Math.PI / 180;
                    const x1 = 50 + 50 * Math.cos(startAngle);
                    const y1 = 50 + 50 * Math.sin(startAngle);
                    const x2 = 50 + 50 * Math.cos(endAngle);
                    const y2 = 50 + 50 * Math.sin(endAngle);
                    
                    return (
                        <g key={i}>
                            <path 
                                d={`M50,50 L${x1},${y1} A50,50 0 0,1 ${x2},${y2} Z`} 
                                fill={seg.color}
                                stroke="white"
                                strokeWidth="0.5"
                            />
                            <text 
                                x="50" 
                                y="50" 
                                fill="white" 
                                fontSize="6" 
                                fontWeight="bold"
                                transform={`rotate(${(i * angle) + (angle/2)}, 50, 50) translate(25, 2)`}
                                textAnchor="middle"
                            >
                                {seg.label}
                            </text>
                        </g>
                    );
                })}
            </svg>
        </div>
      </div>

      <div className="h-8 mb-4 font-bold text-white text-lg">{result}</div>

      <button
        onClick={spinWheel}
        disabled={spinning}
        className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white font-black text-xl rounded-full shadow-lg transform active:scale-95 transition-all disabled:opacity-50 border-b-4 border-blue-800"
      >
        {spinning ? "..." : (lang === 'English' ? "SPIN (50)" : "旋轉 (50)")}
      </button>
    </div>
  );
};

export const GameCenter: React.FC<GamesProps> = (props) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4">
       <div className="md:col-span-2 text-center mb-4">
          <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-6 py-2 rounded-full font-bold text-xl border-2 border-yellow-400 shadow-sm">
             <Coins className="w-6 h-6 text-yellow-600" />
             {props.credits}
          </div>
          <p className="mt-2 text-gray-500 text-sm">
            {props.lang === 'English' ? "Play games to win more credits for premium agents!" : "玩遊戲贏取代幣以解鎖高級 Agents！"}
          </p>
       </div>
       
       <SlotMachine {...props} />
       <WheelPicker {...props} />
    </div>
  );
};