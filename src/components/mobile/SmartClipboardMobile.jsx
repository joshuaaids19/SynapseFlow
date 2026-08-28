import React, { useState } from 'react';
import { 
  Clipboard, 
  Send, 
  Copy, 
  Check, 
  Smartphone, 
  Laptop, 
  Sparkles, 
  Clock,
  ArrowRightLeft
} from 'lucide-react';
import { useOfficeKit } from '../../context/OfficeKitContext';

export const SmartClipboardMobile = () => {
  const { clipboardHistory, pushClipboardItem } = useOfficeKit();
  const [inputText, setInputText] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const handlePush = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    pushClipboardItem(inputText.trim(), 'text');
    setInputText('');
  };

  const handleCopy = (id, content) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
            <Clipboard className="w-4 h-4 text-iqoo-orange" />
            Cross-Device Clipboard
          </h2>
          <p className="text-[11px] text-slate-400">Instant Phone ⇄ PC Bridge</p>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-[10px] font-mono flex items-center gap-1">
          <ArrowRightLeft className="w-2.5 h-2.5" /> FastLink
        </span>
      </div>

      {/* Quick Push Input Box */}
      <form onSubmit={handlePush} className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
        <span className="text-xs font-semibold text-slate-300">Push to PC Clipboard</span>
        <div className="flex gap-2">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type or paste text, links, or code here to beam to your PC..."
            rows={2}
            className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-iqoo-orange resize-none"
          />
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-iqoo-orange hover:bg-orange-500 disabled:opacity-50 text-white text-xs font-bold shadow-md transition-all"
          >
            <Send className="w-3 h-3" />
            <span>Beam to Laptop</span>
          </button>
        </div>
      </form>

      {/* Synced Clipboard Feed */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-300">Synchronized History</span>
          <span className="text-[10px] font-mono text-slate-500">{clipboardHistory.length} items</span>
        </div>

        <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
          {clipboardHistory.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500 font-mono">
              Clipboard is empty. Copy items on your phone or PC to sync!
            </div>
          ) : (
            clipboardHistory.map((clip) => (
              <div
                key={clip.id}
                className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all space-y-1.5"
              >
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <div className="flex items-center gap-1.5">
                    {clip.source?.toLowerCase().includes('phone') ? (
                      <span className="flex items-center gap-1 text-iqoo-orange font-semibold">
                        <Smartphone className="w-3 h-3" /> {clip.source}
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-cyan-400 font-semibold">
                        <Laptop className="w-3 h-3" /> {clip.source}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-slate-500">{clip.timestamp}</span>
                    <button
                      onClick={() => handleCopy(clip.id, clip.content)}
                      className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all"
                      title="Copy to clipboard"
                    >
                      {copiedId === clip.id ? (
                        <Check className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="p-2 rounded-lg bg-slate-950/80 font-mono text-xs text-slate-200 break-words max-h-20 overflow-y-auto">
                  {clip.content}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
