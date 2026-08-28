import React, { useState } from 'react';
import { 
  Smartphone, 
  Laptop, 
  Wifi, 
  Radio, 
  QrCode, 
  ExternalLink, 
  Sparkles, 
  ShieldCheck,
  Zap,
  CheckCircle2,
  Copy,
  Check
} from 'lucide-react';
import { useOfficeKit } from '../../context/OfficeKitContext';

export const SyncStatusBar = ({ activeView, setActiveView }) => {
  const { isConnected, latency, serverInfo, connectedDevices } = useOfficeKit();
  const [showPairModal, setShowPairModal] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const mobileUrl = serverInfo.mobileUrl || `http://${window.location.hostname}:3000/mobile`;

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(mobileUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  return (
    <>
      <header className="flex items-center justify-between px-6 py-3 bg-[#0A0E1A] border-b border-slate-800 text-slate-100 select-none">
        {/* Left: Brand & Tagline */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center shadow-[0_0_15px_rgba(255,107,0,0.5)]">
            <Zap className="w-5 h-5 text-white fill-current" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base tracking-tight text-white">SynapseFlow</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-orange-500/20 text-iqoo-orange border border-orange-500/30 font-mono">
                iQOO 2026
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono">On-Device NPU Desk Copilot & Office Kit Bridge</p>
          </div>
        </div>

        {/* Center: Desktop Workspace Tabs */}
        <div className="hidden lg:flex items-center p-1 bg-slate-900/90 rounded-xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveView('all')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeView === 'all' ? 'bg-iqoo-orange text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            ⚡ Full Studio Grid
          </button>
          <button
            onClick={() => setActiveView('notes')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeView === 'notes' ? 'bg-iqoo-orange text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            📝 Ambient Notes
          </button>
          <button
            onClick={() => setActiveView('canvas')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeView === 'canvas' ? 'bg-iqoo-orange text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            📊 Mermaid Canvas
          </button>
          <button
            onClick={() => setActiveView('kanban')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeView === 'kanban' ? 'bg-iqoo-orange text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            ✅ Task Board
          </button>
        </div>

        {/* Right: FastLink Device Status & Mobile Pairing Button */}
        <div className="flex items-center gap-3">
          {/* Office Kit FastLink Status */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-iqoo-orange animate-ping" />
              <Smartphone className="w-3.5 h-3.5 text-iqoo-orange" />
              <span className="text-slate-300 font-bold hidden sm:inline">iQOO FastLink:</span>
            </div>

            {isConnected ? (
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Radio className="w-3 h-3 animate-pulse" />
                {latency}ms
              </span>
            ) : (
              <span className="text-amber-400">Offline</span>
            )}
          </div>

          {/* Pair Physical Phone Button */}
          <button
            onClick={() => setShowPairModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-bold shadow-md transition-all"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Pair Phone</span>
          </button>
        </div>
      </header>

      {/* Phone Pairing QR Modal */}
      {showPairModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0D1322] border border-slate-700 rounded-3xl p-6 shadow-2xl space-y-4 text-slate-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-orange-500/20 text-iqoo-orange">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">Connect Physical iQOO Phone</h3>
                  <p className="text-xs text-slate-400">Open on phone browser over same Wi-Fi</p>
                </div>
              </div>
              <button
                onClick={() => setShowPairModal(false)}
                className="text-slate-400 hover:text-white text-sm font-mono px-2 py-1 rounded-lg bg-slate-800"
              >
                ✕
              </button>
            </div>

            {/* URL Box with Copy */}
            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="text-[11px] text-slate-400 font-mono">Mobile Copilot URL:</div>
              <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-900 border border-slate-700/80 font-mono text-xs text-iqoo-orange break-all">
                <span>{mobileUrl}</span>
                <button
                  onClick={handleCopyUrl}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                  title="Copy URL"
                >
                  {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 space-y-1.5">
              <p className="font-bold text-white flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Local Network FastLink
              </p>
              <p className="text-[11px] text-slate-400">
                Both devices communicate directly via local WebSockets with sub-15ms latency. No internet connection or cloud service is required.
              </p>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setShowPairModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
