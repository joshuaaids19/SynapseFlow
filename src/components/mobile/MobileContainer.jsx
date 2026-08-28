import React, { useState, useEffect } from 'react';
import { 
  Mic, 
  Camera, 
  Layers, 
  Clipboard, 
  Cpu, 
  Wifi, 
  BatteryCharging, 
  ShieldCheck,
  Radio,
  ExternalLink,
  Eye,
  EyeOff,
  Download,
  Smartphone
} from 'lucide-react';
import { useOfficeKit } from '../../context/OfficeKitContext';
import { AmbientTranscriber } from './AmbientTranscriber';
import { SnapVectorizer } from './SnapVectorizer';
import { TouchDeck } from './TouchDeck';
import { SmartClipboardMobile } from './SmartClipboardMobile';
import { wakeLockService } from '../../services/wakeLockService';
import { haptic } from '../../services/hapticService';

export const MobileContainer = ({ standalone = false }) => {
  const [activeTab, setActiveTab] = useState('ambient'); // 'ambient' | 'vision' | 'deck' | 'clipboard'
  const { isConnected, latency, recentCastNotification } = useOfficeKit();
  const [wakeLockActive, setWakeLockActive] = useState(false);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState(null);

  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Subscribe to WakeLock state
  useEffect(() => {
    // Auto-request wakeLock on mount if standalone phone mode
    if (standalone) {
      wakeLockService.requestWakeLock();
    }

    const unsubscribe = wakeLockService.subscribe((state) => {
      setWakeLockActive(state.isActive);
    });
    return unsubscribe;
  }, [standalone]);

  // Capture PWA beforeinstallprompt
  useEffect(() => {
    const handleInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredInstallPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleInstallPrompt);
  }, []);

  const handleInstallApp = async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredInstallPrompt(null);
    }
  };

  const toggleWakeLock = async () => {
    haptic.light();
    await wakeLockService.toggle();
  };

  const handleTabChange = (tab) => {
    haptic.light();
    setActiveTab(tab);
  };

  return (
    <div className={`flex flex-col items-center justify-center ${standalone ? 'min-h-screen p-2 sm:p-4' : 'w-full h-full'}`}>
      {/* Smartphone Chassis */}
      <div className={`relative flex flex-col bg-[#080C14] text-slate-100 rounded-[38px] border-[5px] border-[#1E293B] shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_25px_rgba(255,107,0,0.15)] overflow-hidden transition-all duration-300 ${standalone ? 'w-full max-w-[410px] h-[860px]' : 'w-[370px] h-[760px]'}`}>
        
        {/* Top Camera Punch Hole & Speaker */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-4 flex items-center justify-center z-50">
          <div className="w-3.5 h-3.5 bg-black rounded-full border border-slate-700/80 shadow-inner flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-blue-950 rounded-full" />
          </div>
        </div>

        {/* Status Bar */}
        <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[11px] font-mono text-slate-400 select-none z-40">
          <span className="font-semibold text-slate-200">{currentTime}</span>
          
          {/* Hardware NPU, WakeLock & FastLink Badges */}
          <div className="flex items-center gap-2">
            {/* Screen WakeLock Toggle */}
            <button
              onClick={toggleWakeLock}
              className={`flex items-center gap-1 px-1.5 py-0.5 rounded-full border text-[9px] font-bold transition-all ${
                wakeLockActive 
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-[0_0_8px_rgba(245,158,11,0.3)]' 
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
              title={wakeLockActive ? 'Always-On Desk Screen: ACTIVE' : 'Screen Auto-Lock enabled'}
            >
              {wakeLockActive ? <Eye className="w-2.5 h-2.5 text-amber-400 animate-pulse" /> : <EyeOff className="w-2.5 h-2.5" />}
              <span>{wakeLockActive ? 'ALWAYS-ON' : 'SLEEP ON'}</span>
            </button>

            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-iqoo-orange text-[9px] font-bold">
              <Cpu className="w-2.5 h-2.5 text-iqoo-orange animate-pulse" />
              <span>NPU INT4</span>
            </div>
            <div className="flex items-center gap-1">
              <Wifi className="w-3 h-3 text-cyan-400" />
              <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
            </div>
          </div>
        </div>

        {/* Header Ribbon: iQOO Office Kit FastLink Indicator */}
        <div className="flex items-center justify-between px-4 py-2 bg-slate-900/90 border-b border-slate-800 text-[11px]">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-iqoo-orange shadow-[0_0_8px_#FF6B00] animate-ping" />
            <span className="font-semibold text-slate-200">iQOO 13 Flagship</span>
            <span className="text-[9px] px-1 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">Snapdragon 8 Gen 3</span>
          </div>

          <div className="flex items-center gap-1 text-[10px]">
            {isConnected ? (
              <span className="flex items-center gap-1 text-emerald-400 font-mono">
                <Radio className="w-2.5 h-2.5 animate-pulse" />
                FastLink ({latency}ms)
              </span>
            ) : (
              <span className="text-yellow-400 font-mono">Connecting Bridge...</span>
            )}
          </div>
        </div>

        {/* PWA Install Banner */}
        {deferredInstallPrompt && (
          <div className="px-4 py-2 bg-gradient-to-r from-orange-600/30 to-amber-600/30 border-b border-orange-500/40 flex items-center justify-between text-xs z-40">
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-iqoo-orange" />
              <span className="text-slate-200 font-medium text-[11px]">Install on Home Screen</span>
            </div>
            <button
              onClick={handleInstallApp}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-iqoo-orange hover:bg-orange-500 text-white font-bold text-[10px] font-mono shadow-sm"
            >
              <Download className="w-3 h-3" />
              <span>Install PWA</span>
            </button>
          </div>
        )}

        {/* Floating Notification Toast for Synced Items */}
        {recentCastNotification && (
          <div className="absolute top-16 left-3 right-3 bg-gradient-to-r from-orange-600/90 to-amber-600/90 backdrop-blur-md text-white text-xs font-semibold px-3 py-2 rounded-xl shadow-lg border border-orange-400/40 z-50 flex items-center justify-between animate-stream-text">
            <span>{recentCastNotification}</span>
            <ExternalLink className="w-3.5 h-3.5 text-white/90" />
          </div>
        )}

        {/* Main Phone Viewport */}
        <div className="flex-1 overflow-y-auto px-4 py-3 pb-20 scrollbar-none">
          {activeTab === 'ambient' && <AmbientTranscriber />}
          {activeTab === 'vision' && <SnapVectorizer />}
          {activeTab === 'deck' && <TouchDeck />}
          {activeTab === 'clipboard' && <SmartClipboardMobile />}
        </div>

        {/* Bottom Navigation Dock */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-slate-950/95 backdrop-blur-md border-t border-slate-800/80 px-4 flex items-center justify-around z-40">
          <button
            onClick={() => handleTabChange('ambient')}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === 'ambient' ? 'text-iqoo-orange scale-105' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className={`p-1.5 rounded-xl transition-all ${activeTab === 'ambient' ? 'bg-orange-500/20 shadow-[0_0_12px_rgba(255,107,0,0.3)]' : ''}`}>
              <Mic className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-medium">Ambient AI</span>
          </button>

          <button
            onClick={() => handleTabChange('vision')}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === 'vision' ? 'text-iqoo-orange scale-105' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className={`p-1.5 rounded-xl transition-all ${activeTab === 'vision' ? 'bg-orange-500/20 shadow-[0_0_12px_rgba(255,107,0,0.3)]' : ''}`}>
              <Camera className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-medium">Snap Vision</span>
          </button>

          <button
            onClick={() => handleTabChange('deck')}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === 'deck' ? 'text-iqoo-orange scale-105' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className={`p-1.5 rounded-xl transition-all ${activeTab === 'deck' ? 'bg-orange-500/20 shadow-[0_0_12px_rgba(255,107,0,0.3)]' : ''}`}>
              <Layers className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-medium">Touch Deck</span>
          </button>

          <button
            onClick={() => handleTabChange('clipboard')}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === 'clipboard' ? 'text-iqoo-orange scale-105' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className={`p-1.5 rounded-xl transition-all ${activeTab === 'clipboard' ? 'bg-orange-500/20 shadow-[0_0_12px_rgba(255,107,0,0.3)]' : ''}`}>
              <Clipboard className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-medium">Clipboard</span>
          </button>
        </div>

        {/* Home Navigation Indicator Bar */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-600/60 rounded-full z-50 pointer-events-none" />
      </div>
    </div>
  );
};
