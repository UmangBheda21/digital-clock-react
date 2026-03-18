import React, { useState, useEffect } from 'react';
import { Clock, Calendar, Settings, Moon, Sun, Monitor, Type } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

/**
 * Digital Clock Application
 * A sleek, hardware-inspired digital clock with real-time updates.
 * (JavaScript version)
 */
export default function App() {
  const [time, setTime] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(false);
  const [showSeconds, setShowSeconds] = useState(true);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    const options = {
      timeZone: 'Asia/Kolkata',
      hour12: !is24Hour,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    };

    const formatter = new Intl.DateTimeFormat('en-US', options);
    const parts = formatter.formatToParts(date);
    
    const hours = parts.find(p => p.type === 'hour').value;
    const minutes = parts.find(p => p.type === 'minute').value;
    const seconds = parts.find(p => p.type === 'second').value;
    const dayPeriod = parts.find(p => p.type === 'dayPeriod');
    const ampm = dayPeriod ? dayPeriod.value : '';

    return {
      hours,
      minutes,
      seconds,
      ampm
    };
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const { hours, minutes, seconds, ampm } = formatTime(time);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#0a0a0a] overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-2xl"
      >
        {/* Hardware Widget Container */}
        <div className="bg-[#151619] border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-xl">
          
          {/* Top Bar */}
          <div className="flex justify-between items-center mb-12">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 glow-effect" />
              <span className="text-[10px] font-mono tracking-[0.2em] text-white/40 uppercase">System Active</span>
            </div>
            <button 
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 rounded-full hover:bg-white/5 transition-colors text-white/40 hover:text-white"
            >
              <Settings size={18} />
            </button>
          </div>

          {/* Clock Display */}
          <div className="flex flex-col items-center justify-center">
            <div className="flex items-baseline gap-2 md:gap-4">
              <div className="flex items-center gap-1 md:gap-2">
                <TimeUnit value={hours} label="HOURS" />
                <span className="text-4xl md:text-6xl font-mono text-white/20 mb-4">:</span>
                <TimeUnit value={minutes} label="MINUTES" />
                {showSeconds && (
                  <>
                    <span className="text-4xl md:text-6xl font-mono text-white/20 mb-4">:</span>
                    <TimeUnit value={seconds} label="SECONDS" />
                  </>
                )}
              </div>
              
              {!is24Hour && (
                <div className="flex flex-col items-start ml-2 md:ml-4">
                  <span className="text-xs md:text-sm font-mono tracking-widest text-emerald-500/80 font-bold">
                    {ampm}
                  </span>
                </div>
              )}
            </div>

            {/* Date Display */}
            <motion.div 
              key={time.toDateString()}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 text-center"
            >
              <span className="font-serif italic text-lg md:text-xl text-white/60 tracking-wide">
                {formatDate(time)}
              </span>
            </motion.div>
          </div>

          {/* Settings Overlay */}
          <AnimatePresence>
            {showSettings && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-12 pt-8 border-t border-white/5 overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <Monitor size={18} className="text-white/40" />
                      <span className="text-sm font-medium">24-Hour Format</span>
                    </div>
                    <Toggle active={is24Hour} onClick={() => setIs24Hour(!is24Hour)} />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <Clock size={18} className="text-white/40" />
                      <span className="text-sm font-medium">Show Seconds</span>
                    </div>
                    <Toggle active={showSeconds} onClick={() => setShowSeconds(!showSeconds)} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Branding/Status */}
          <div className="mt-12 flex justify-between items-end">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest">Model</span>
              <span className="text-[11px] font-mono text-white/40">DIGI-CHRONO V1.0</span>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col items-end gap-1">
                <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest">Timezone</span>
                <span className="text-[11px] font-mono text-white/40">
                  Asia/Kolkata (IST)
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Footer Micro-details */}
      <div className="absolute bottom-8 left-0 w-full flex justify-center px-8">
        <div className="flex gap-8 text-[10px] font-mono text-white/20 uppercase tracking-[0.3em]">
          <span>Precision Timing</span>
          <span>•</span>
          <span>Hardware Interface</span>
          <span>•</span>
          <span>EST. 2026</span>
        </div>
      </div>
    </div>
  );
}

function TimeUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <span className="text-5xl md:text-8xl font-mono font-light tracking-tighter text-white tabular-nums">
          {value}
        </span>
      </div>
      <span className="text-[9px] md:text-[10px] font-mono text-white/20 mt-2 tracking-[0.2em] uppercase">
        {label}
      </span>
    </div>
  );
}

function Toggle({ active, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`w-10 h-5 rounded-full transition-colors relative ${active ? 'bg-emerald-500' : 'bg-white/10'}`}
    >
      <motion.div 
        animate={{ x: active ? 22 : 2 }}
        className="absolute top-1 left-0 w-3 h-3 bg-white rounded-full shadow-sm"
      />
    </button>
  );
}
