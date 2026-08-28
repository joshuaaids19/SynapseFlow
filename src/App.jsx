import React, { useState, useEffect } from 'react';
import { OfficeKitProvider, useOfficeKit } from './context/OfficeKitContext';
import { MobileContainer } from './components/mobile/MobileContainer';
import { DesktopWorkspace } from './components/desktop/DesktopWorkspace';
import { 
  Smartphone, 
  Laptop, 
  Columns, 
  Sparkles, 
  Zap, 
  Info, 
  Radio, 
  ChevronRight,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

const AppContent = () => {
  // Detect route from URL path or local state
  const getInitialMode = () => {
    const path = window.location.pathname.toLowerCase();
    if (path.includes('/mobile')) return 'mobile';
    if (path.includes('/desktop')) return 'desktop';
    return 'studio'; // Default dual split-view
  };

  const [mode, setMode] = useState(getInitialMode);
  const { isConnected, latency, serverInfo } = useOfficeKit();

  useEffect(() => {
    const handlePopState = () => {
      setMode(getInitialMode());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleModeChange = (newMode) => {
    setMode(newMode);
    let newPath = '/';
    if (newMode === 'mobile') newPath = '/mobile';
    if (newMode === 'desktop') newPath = '/desktop';
    window.history.pushState({}, '', newPath);
  };

  return (
    <div className="min-h-screen bg-[#080C14] text-slate-100 flex flex-col font-sans">
      {/* Top Universal Demo Bar (Shown in Studio / Desktop view) */}
      {mode === 'studio' && (
        <header className="px-4 py-2 bg-[#0F172A] border-b border-slate-800 flex items-center justify-between text-xs select-none">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 font-bold text-white">
              <span className="w-2.5 h-2.5 rounded-full bg-iqoo-orange animate-ping" />
              <span>SynapseFlow Studio</span>
            </div>
            <span className="hidden sm:inline px-2 py-0.5 rounded-full bg-orange-500/10 text-iqoo-orange border border-orange-500/30 text-[10px] font-mono">
              iQOO Hackathon Dual-Device Live Sandbox
            </span>
          </div>

          {/* Mode Switcher Buttons */}
          <div className="flex items-center gap-1 bg-slate-900 p-0.5 rounded-xl border border-slate-800 text-[11px] font-semibold">
            <button
              onClick={() => handleModeChange('studio')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-all ${
                mode === 'studio' ? 'bg-iqoo-orange text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Columns className="w-3.5 h-3.5" />
              <span>Studio Split-Screen</span>
            </button>

            <button
              onClick={() => handleModeChange('mobile')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-all ${
                mode === 'mobile' ? 'bg-iqoo-orange text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Phone Only</span>
            </button>

            <button
              onClick={() => handleModeChange('desktop')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-all ${
                mode === 'desktop' ? 'bg-iqoo-orange text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Laptop className="w-3.5 h-3.5" />
              <span>PC Workspace Only</span>
            </button>
          </div>

          {/* Connection & Network Status */}
          <div className="flex items-center gap-2 text-[10px] font-mono">
            <span className="text-emerald-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Zero-Cloud
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-cyan-400">FastLink: {latency}ms</span>
          </div>
        </header>
      )}

      {/* Mode Viewport Rendering */}
      {mode === 'mobile' && (
        <div className="flex-1 flex flex-col items-center justify-center p-2 sm:p-4 bg-[#050811]">
          {/* Quick back to Studio button on mobile */}
          <div className="w-full max-w-[410px] mb-2 flex justify-between items-center px-2">
            <button
              onClick={() => handleModeChange('studio')}
              className="text-[11px] font-mono text-slate-400 hover:text-iqoo-orange flex items-center gap-1"
            >
              ← Back to Studio View
            </button>
            <span className="text-[10px] font-mono text-emerald-400">
              🟢 Connected to PC
            </span>
          </div>
          <MobileContainer standalone={true} />
        </div>
      )}

      {mode === 'desktop' && (
        <div className="flex-1 flex flex-col">
          <DesktopWorkspace />
        </div>
      )}

      {mode === 'studio' && (
        <div className="flex-1 flex flex-col xl:flex-row overflow-hidden">
          {/* Left / Center: Interactive Simulated iQOO Phone Frame */}
          <div className="xl:w-[460px] bg-[#070B16] border-r border-slate-800/80 p-4 sm:p-6 flex flex-col items-center justify-center overflow-y-auto shrink-0">
            <div className="mb-3 text-center">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono flex items-center justify-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5 text-iqoo-orange" />
                iQOO Flagship Device (Desk Copilot)
              </span>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                Snapdragon NPU + iQOO Office Kit FastLink
              </p>
            </div>

            <MobileContainer standalone={false} />
          </div>

          {/* Right: Live PC Desktop Workspace */}
          <div className="flex-1 flex flex-col overflow-y-auto bg-[#080C14]">
            <DesktopWorkspace />
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <OfficeKitProvider>
      <AppContent />
    </OfficeKitProvider>
  );
}
