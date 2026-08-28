import React, { useState } from 'react';
import { 
  SyncStatusBar 
} from './SyncStatusBar';
import { 
  LiveNotesEditor 
} from './LiveNotesEditor';
import { 
  MermaidCanvas 
} from './MermaidCanvas';
import { 
  TaskKanban 
} from './TaskKanban';
import { 
  NpuTelemetryHud 
} from './NpuTelemetryHud';
import { 
  Clipboard, 
  Smartphone, 
  Laptop, 
  Copy, 
  Check, 
  Layers, 
  Sparkles,
  Zap
} from 'lucide-react';
import { useOfficeKit } from '../../context/OfficeKitContext';

export const DesktopWorkspace = () => {
  const [activeView, setActiveView] = useState('all'); // 'all' | 'notes' | 'canvas' | 'kanban'
  const { clipboardHistory, pushClipboardItem } = useOfficeKit();
  const [clipInput, setClipInput] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const handleDesktopClipboardPush = (e) => {
    e.preventDefault();
    if (!clipInput.trim()) return;
    pushClipboardItem(clipInput.trim(), 'text');
    setClipInput('');
  };

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex flex-col h-screen bg-[#080C14] text-slate-100 overflow-hidden">
      {/* Top Status & Navigation Bar */}
      <SyncStatusBar activeView={activeView} setActiveView={setActiveView} />

      {/* Main Workspace Canvas */}
      <main className="flex-1 p-3 sm:p-4 overflow-y-auto space-y-4">
        {/* Hardware Telemetry Strip */}
        <NpuTelemetryHud />

        {/* Dynamic Panels Layout */}
        {activeView === 'all' && (
          <div className="space-y-4">
            {/* Top 2 Columns: Live Notes Document + Vector Mermaid Canvas */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[460px]">
              <div className="lg:col-span-6 h-[460px]">
                <LiveNotesEditor />
              </div>
              <div className="lg:col-span-6 h-[460px]">
                <MermaidCanvas />
              </div>
            </div>

            {/* Bottom 2 Columns: Kanban Action Tasks + Cross-Device Clipboard Deck */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[380px]">
              <div className="lg:col-span-8 h-[380px]">
                <TaskKanban />
              </div>

              {/* Desktop Cross-Device Clipboard Panel */}
              <div className="lg:col-span-4 h-[380px] flex flex-col bg-[#0D1322] rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="p-1 rounded-lg bg-cyan-500/20 text-cyan-400">
                      <Clipboard className="w-3.5 h-3.5" />
                    </div>
                    <h3 className="font-bold text-slate-100">Live Synced Clipboard</h3>
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400">FastLink ⇄ PC</span>
                </div>

                <div className="p-3 bg-slate-950/60 border-b border-slate-800">
                  <form onSubmit={handleDesktopClipboardPush} className="flex gap-2">
                    <input
                      type="text"
                      value={clipInput}
                      onChange={(e) => setClipInput(e.target.value)}
                      placeholder="Type snippet to push to iQOO phone..."
                      className="flex-1 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-iqoo-orange font-mono"
                    />
                    <button
                      type="submit"
                      disabled={!clipInput.trim()}
                      className="px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white text-xs font-bold font-mono transition-all shadow-sm"
                    >
                      Push
                    </button>
                  </form>
                </div>

                <div className="flex-1 p-3 overflow-y-auto space-y-2 bg-[#0A0E1A]">
                  {clipboardHistory.map((clip) => (
                    <div
                      key={clip.id}
                      className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80 hover:border-cyan-500/40 text-xs space-y-1 transition-all"
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                        <span className={`font-semibold flex items-center gap-1 ${
                          clip.source?.toLowerCase().includes('phone') ? 'text-iqoo-orange' : 'text-cyan-400'
                        }`}>
                          {clip.source?.toLowerCase().includes('phone') ? <Smartphone className="w-3 h-3" /> : <Laptop className="w-3 h-3" />}
                          {clip.source}
                        </span>
                        <div className="flex items-center gap-2">
                          <span>{clip.timestamp}</span>
                          <button
                            onClick={() => handleCopy(clip.id, clip.content)}
                            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
                            title="Copy to clipboard"
                          >
                            {copiedId === clip.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          </button>
                        </div>
                      </div>
                      <div className="p-1.5 rounded bg-slate-950/80 font-mono text-[11px] text-slate-200 break-words">
                        {clip.content}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === 'notes' && (
          <div className="h-[calc(100vh-210px)]">
            <LiveNotesEditor />
          </div>
        )}

        {activeView === 'canvas' && (
          <div className="h-[calc(100vh-210px)]">
            <MermaidCanvas />
          </div>
        )}

        {activeView === 'kanban' && (
          <div className="h-[calc(100vh-210px)]">
            <TaskKanban />
          </div>
        )}
      </main>
    </div>
  );
};
