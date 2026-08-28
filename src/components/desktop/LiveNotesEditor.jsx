import React, { useState } from 'react';
import { 
  FileText, 
  Copy, 
  Check, 
  Download, 
  Sparkles, 
  Clock, 
  Share2, 
  BookOpen,
  Edit3
} from 'lucide-react';
import { useOfficeKit } from '../../context/OfficeKitContext';

export const LiveNotesEditor = () => {
  const { activeMeeting, isSimulatingAudio, liveMicActive } = useOfficeKit();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('formatted'); // 'formatted' | 'raw'

  const handleCopy = () => {
    navigator.clipboard.writeText(activeMeeting.markdownNote || activeMeeting.summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportMarkdown = () => {
    const content = activeMeeting.markdownNote || activeMeeting.summary;
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `meeting-notes-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full bg-[#0D1322] rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
      {/* Editor Header Toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 text-xs">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-lg bg-orange-500/20 text-iqoo-orange">
            <FileText className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-100 flex items-center gap-2">
              {activeMeeting.title || 'Live Ambient Document'}
              {(isSimulatingAudio || liveMicActive) && (
                <span className="flex items-center gap-1 text-[10px] font-mono px-1.5 py-0.2 rounded bg-orange-500/20 text-iqoo-orange animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-iqoo-orange animate-ping" />
                  Streaming Live
                </span>
              )}
            </h3>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <div className="flex p-0.5 bg-slate-950 rounded-lg border border-slate-800 text-[11px] font-medium">
            <button
              onClick={() => setActiveTab('formatted')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                activeTab === 'formatted' ? 'bg-iqoo-orange text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Formatted Document
            </button>
            <button
              onClick={() => setActiveTab('raw')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                activeTab === 'raw' ? 'bg-iqoo-orange text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Raw Markdown
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-[11px] transition-all"
            title="Copy Markdown"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            onClick={handleExportMarkdown}
            className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all"
            title="Export Markdown"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Editor Content Area */}
      <div className="flex-1 p-5 overflow-y-auto bg-[#0A0E1A] text-slate-200">
        {activeTab === 'formatted' ? (
          <div className="space-y-4 max-w-3xl">
            {/* Header Block */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1 font-mono text-cyan-400">
                  <Sparkles className="w-3 h-3 text-iqoo-orange" /> SynapseFlow Ambient Transcriber
                </span>
                <span className="font-mono text-[10px]">NPU Latency: 11.2ms</span>
              </div>
              <p className="text-xs text-slate-300 italic leading-relaxed">
                "{activeMeeting.summary}"
              </p>
            </div>

            {/* Key Decisions Block */}
            {activeMeeting.decisions && activeMeeting.decisions.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Key Consensus & Decisions ({activeMeeting.decisions.length})
                </h4>
                <div className="space-y-1.5">
                  {activeMeeting.decisions.map((dec, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/80 text-xs flex items-start gap-2.5 text-slate-200"
                    >
                      <Check className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{dec}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Structured Table */}
            {activeMeeting.actionItems && activeMeeting.actionItems.length > 0 && (
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-iqoo-orange" />
                  Live Action Items Matrix
                </h4>

                <div className="rounded-xl border border-slate-800 overflow-hidden bg-slate-900/60 text-xs">
                  <table className="w-full text-left">
                    <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800 font-mono text-[11px]">
                      <tr>
                        <th className="p-2.5">Task Description</th>
                        <th className="p-2.5">Assignee</th>
                        <th className="p-2.5">Priority</th>
                        <th className="p-2.5">Deadline</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-sans">
                      {activeMeeting.actionItems.map((act) => (
                        <tr key={act.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="p-2.5 font-medium text-slate-200">{act.task}</td>
                          <td className="p-2.5 font-mono text-cyan-400 text-[11px]">@{act.assignee}</td>
                          <td className="p-2.5">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase font-mono ${
                              act.priority === 'high' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {act.priority}
                            </span>
                          </td>
                          <td className="p-2.5 font-mono text-amber-300 text-[11px]">{act.deadline}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        ) : (
          <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
            {activeMeeting.markdownNote || activeMeeting.summary}
          </pre>
        )}
      </div>
    </div>
  );
};
