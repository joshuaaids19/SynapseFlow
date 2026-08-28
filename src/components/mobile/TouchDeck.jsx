import React, { useState } from 'react';
import { 
  Layers, 
  Volume2, 
  VolumeX, 
  Monitor, 
  Terminal, 
  Sparkles, 
  Copy, 
  Zap, 
  MousePointer, 
  Flame, 
  Maximize2,
  Shield
} from 'lucide-react';
import { useOfficeKit } from '../../context/OfficeKitContext';

export const TouchDeck = () => {
  const { triggerMacro, pushClipboardItem, activeMeeting, activeDiagram } = useOfficeKit();
  const [activeMode, setActiveMode] = useState('coding');
  const [isMuted, setIsMuted] = useState(false);

  const handleMacro = (name, action) => {
    triggerMacro(name, action);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    handleMacro(isMuted ? 'Unmute PC Mic' : 'Mute PC Mic', 'MUTE_TOGGLE');
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-iqoo-orange" />
            Desk Touch Deck
          </h2>
          <p className="text-[11px] text-slate-400">Tactile PC Workspace Macros</p>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-[10px] font-mono">
          FastLink Direct
        </span>
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-3 gap-1 p-1 bg-slate-900 rounded-xl border border-slate-800 text-[11px] font-semibold">
        <button
          onClick={() => setActiveMode('coding')}
          className={`py-1.5 rounded-lg transition-all ${
            activeMode === 'coding' ? 'bg-iqoo-orange text-white shadow-sm' : 'text-slate-400 hover:text-white'
          }`}
        >
          💻 Developer
        </button>
        <button
          onClick={() => setActiveMode('meeting')}
          className={`py-1.5 rounded-lg transition-all ${
            activeMode === 'meeting' ? 'bg-iqoo-orange text-white shadow-sm' : 'text-slate-400 hover:text-white'
          }`}
        >
          🎙️ Meeting
        </button>
        <button
          onClick={() => setActiveMode('presentation')}
          className={`py-1.5 rounded-lg transition-all ${
            activeMode === 'presentation' ? 'bg-iqoo-orange text-white shadow-sm' : 'text-slate-400 hover:text-white'
          }`}
        >
          📊 Pitch
        </button>
      </div>

      {/* 2x3 Macro Action Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        {/* Macro 1: Mute/Unmute */}
        <button
          onClick={toggleMute}
          className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between h-24 transition-all duration-200 ${
            isMuted 
              ? 'bg-red-500/10 border-red-500/40 text-red-300' 
              : 'bg-slate-900/80 border-slate-800 hover:border-orange-500/40 text-slate-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className={`p-2 rounded-xl ${isMuted ? 'bg-red-500/20 text-red-400' : 'bg-slate-800 text-slate-300'}`}>
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </div>
            <span className="text-[9px] font-mono text-slate-500">M1</span>
          </div>
          <div>
            <div className="text-xs font-bold">{isMuted ? 'Unmute PC Mic' : 'Mute PC Mic'}</div>
            <div className="text-[10px] text-slate-400">Global toggle</div>
          </div>
        </button>

        {/* Macro 2: Inject Whiteboard Code */}
        <button
          onClick={() => {
            pushClipboardItem(activeDiagram.generatedCode || '// SynapseFlow AST Inject', 'code');
            handleMacro('Inject Diagram Code to IDE', 'CODE_INJECT');
          }}
          className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-orange-500/40 text-slate-200 text-left flex flex-col justify-between h-24 transition-all"
        >
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-xl bg-orange-500/20 text-iqoo-orange">
              <Terminal className="w-4 h-4" />
            </div>
            <span className="text-[9px] font-mono text-slate-500">M2</span>
          </div>
          <div>
            <div className="text-xs font-bold">Inject Code to IDE</div>
            <div className="text-[10px] text-slate-400">Send AST to cursor</div>
          </div>
        </button>

        {/* Macro 3: Push Meeting Summary to Clipboard */}
        <button
          onClick={() => {
            pushClipboardItem(activeMeeting.markdownNote || activeMeeting.summary, 'markdown');
            handleMacro('Push Notes to Clipboard', 'NOTES_CLIP');
          }}
          className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-orange-500/40 text-slate-200 text-left flex flex-col justify-between h-24 transition-all"
        >
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400">
              <Copy className="w-4 h-4" />
            </div>
            <span className="text-[9px] font-mono text-slate-500">M3</span>
          </div>
          <div>
            <div className="text-xs font-bold">Copy Full Notes</div>
            <div className="text-[10px] text-slate-400">Sync Markdown to PC</div>
          </div>
        </button>

        {/* Macro 4: Focus Mode / Zen */}
        <button
          onClick={() => handleMacro('Toggle PC Zen Focus Mode', 'ZEN_FOCUS')}
          className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-orange-500/40 text-slate-200 text-left flex flex-col justify-between h-24 transition-all"
        >
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-[9px] font-mono text-slate-500">M4</span>
          </div>
          <div>
            <div className="text-xs font-bold">Zen Focus Mode</div>
            <div className="text-[10px] text-slate-400">Dims background UI</div>
          </div>
        </button>

        {/* Macro 5: Screenshot Cast */}
        <button
          onClick={() => handleMacro('Capture PC Snapshot', 'PC_SNAPSHOT')}
          className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-orange-500/40 text-slate-200 text-left flex flex-col justify-between h-24 transition-all"
        >
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
              <Monitor className="w-4 h-4" />
            </div>
            <span className="text-[9px] font-mono text-slate-500">M5</span>
          </div>
          <div>
            <div className="text-xs font-bold">Capture Desktop</div>
            <div className="text-[10px] text-slate-400">Snap laptop window</div>
          </div>
        </button>

        {/* Macro 6: NPU Turbo Boost */}
        <button
          onClick={() => handleMacro('Qualcomm Hexagon NPU Boost', 'NPU_BOOST')}
          className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-orange-500/40 text-slate-200 text-left flex flex-col justify-between h-24 transition-all"
        >
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
              <Flame className="w-4 h-4" />
            </div>
            <span className="text-[9px] font-mono text-slate-500">M6</span>
          </div>
          <div>
            <div className="text-xs font-bold">NPU Turbo Burst</div>
            <div className="text-[10px] text-slate-400">Peak 45 TOPS burst</div>
          </div>
        </button>
      </div>

      {/* Desk Companion Quick Bar */}
      <div className="p-3 rounded-2xl bg-gradient-to-r from-orange-500/10 to-slate-900 border border-orange-500/30 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-emerald-400" />
          <span className="font-semibold text-slate-200">Zero Cloud Network Egress</span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400">0.00 KB</span>
      </div>
    </div>
  );
};
