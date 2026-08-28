import React, { useState } from 'react';
import { 
  Mic, 
  MicOff, 
  Play, 
  Send, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  User, 
  AlertCircle, 
  Zap, 
  ShieldAlert,
  ChevronRight
} from 'lucide-react';
import { useOfficeKit } from '../../context/OfficeKitContext';
import { WaveformVisualizer } from '../common/WaveformVisualizer';

export const AmbientTranscriber = () => {
  const { 
    activeMeeting, 
    isSimulatingAudio, 
    liveMicActive, 
    liveTranscript, 
    runAudioSimulation, 
    toggleLiveMic,
    sendPacket 
  } = useOfficeKit();

  const [selectedPresetId, setSelectedPresetId] = useState('sprint_planning');
  const [customText, setCustomText] = useState('');

  const handleRunPreset = (presetId) => {
    setSelectedPresetId(presetId);
    runAudioSimulation(presetId);
  };

  const handleCastCustomText = (e) => {
    e.preventDefault();
    if (!customText.trim()) return;
    sendPacket('PROCESS_LIVE_SPEECH', { transcriptText: customText });
    setCustomText('');
  };

  return (
    <div className="space-y-4">
      {/* Title & Desk Mode Tag */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-iqoo-orange" />
            Ambient Meeting Copilot
          </h2>
          <p className="text-[11px] text-slate-400">Snapdragon NPU Whisper + Gemma 2B</p>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono">
          0 Cloud Lag
        </span>
      </div>

      {/* Main Mic / Listening Centerpiece Card */}
      <div className="relative rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 p-4 border border-slate-800 shadow-lg overflow-hidden">
        {/* Animated Background Ring when Listening */}
        {(liveMicActive || isSimulatingAudio) && (
          <div className="absolute inset-0 bg-orange-500/10 animate-pulse pointer-events-none" />
        )}

        <div className="flex flex-col items-center justify-center text-center space-y-3">
          {/* Waveform Visualizer */}
          <div className="w-full px-2">
            <WaveformVisualizer 
              isActive={liveMicActive || isSimulatingAudio} 
              count={28} 
              height={40} 
              color="orange"
            />
          </div>

          {/* Record Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleLiveMic}
              className={`relative flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-md ${
                liveMicActive
                  ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(239,68,68,0.6)] animate-pulse'
                  : 'bg-iqoo-orange text-white hover:bg-orange-500 shadow-[0_0_15px_rgba(255,107,0,0.4)]'
              }`}
            >
              {liveMicActive ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{liveMicActive ? 'Stop Listening' : 'Start Live Mic'}</span>
            </button>
          </div>

          <p className="text-[10px] text-slate-400 font-mono">
            {liveMicActive 
              ? '🎙️ Listening via Web Speech API & Snapdragon NPU...' 
              : isSimulatingAudio
              ? '⚡ Running On-Device Audio Synthesis...'
              : 'Place phone on desk during meetings for automatic notes'}
          </p>
        </div>

        {/* Live Speech Stream Box */}
        {(liveTranscript || liveMicActive) && (
          <div className="mt-3 p-2.5 rounded-xl bg-slate-950/80 border border-slate-700/60 text-xs font-mono text-slate-200">
            <div className="text-[10px] text-iqoo-orange font-bold mb-1 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-iqoo-orange animate-ping" />
              LIVE NPU TRANSCRIPT:
            </div>
            <p className="text-slate-300 italic">{liveTranscript || 'Awaiting spoken input...'}</p>
          </div>
        )}
      </div>

      {/* Demo Scenario Presets */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-300">Hackathon Demo Audio Presets</span>
          <span className="text-[10px] text-slate-400">1-Click Live Test</span>
        </div>

        <div className="space-y-2">
          <button
            onClick={() => handleRunPreset('sprint_planning')}
            className={`w-full p-2.5 rounded-xl text-left border transition-all flex items-center justify-between ${
              selectedPresetId === 'sprint_planning'
                ? 'bg-orange-500/10 border-iqoo-orange/60 shadow-[0_0_10px_rgba(255,107,0,0.15)]'
                : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-orange-500/20 text-iqoo-orange">
                <Play className="w-3.5 h-3.5 fill-current" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-200">🚀 Sprint Planning Sync</div>
                <div className="text-[10px] text-slate-400">Redis cache & API Gateway delegation</div>
              </div>
            </div>
            <span className="text-[10px] font-mono text-slate-400">18s</span>
          </button>

          <button
            onClick={() => handleRunPreset('product_design')}
            className={`w-full p-2.5 rounded-xl text-left border transition-all flex items-center justify-between ${
              selectedPresetId === 'product_design'
                ? 'bg-orange-500/10 border-iqoo-orange/60 shadow-[0_0_10px_rgba(255,107,0,0.15)]'
                : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400">
                <Play className="w-3.5 h-3.5 fill-current" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-200">🎨 Sub-20ms UX Review</div>
                <div className="text-[10px] text-slate-400">Cross-device haptics & FastLink</div>
              </div>
            </div>
            <span className="text-[10px] font-mono text-slate-400">14s</span>
          </button>

          <button
            onClick={() => handleRunPreset('security_postmortem')}
            className={`w-full p-2.5 rounded-xl text-left border transition-all flex items-center justify-between ${
              selectedPresetId === 'security_postmortem'
                ? 'bg-orange-500/10 border-iqoo-orange/60 shadow-[0_0_10px_rgba(255,107,0,0.15)]'
                : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                <Play className="w-3.5 h-3.5 fill-current" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-200">🛡️ Zero-Cloud Edge Audit</div>
                <div className="text-[10px] text-slate-400">100% offline enterprise privacy proof</div>
              </div>
            </div>
            <span className="text-[10px] font-mono text-slate-400">16s</span>
          </button>
        </div>
      </div>

      {/* Extracted Tasks Preview */}
      <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-200 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            NPU Extracted Actions ({activeMeeting.actionItems?.length || 0})
          </span>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-orange-500/20 text-iqoo-orange font-mono">
            Synced to PC
          </span>
        </div>

        <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
          {activeMeeting.actionItems?.map((act) => (
            <div 
              key={act.id} 
              className="p-2 rounded-xl bg-slate-950/60 border border-slate-800/80 text-[11px] flex items-start justify-between gap-2"
            >
              <div className="flex-1">
                <p className="text-slate-200 font-medium leading-tight">{act.task}</p>
                <div className="flex items-center gap-2 mt-1 text-[9px] text-slate-400">
                  <span className="flex items-center gap-0.5 text-cyan-400">
                    <User className="w-2.5 h-2.5" /> @{act.assignee}
                  </span>
                  <span>•</span>
                  <span className="text-amber-400">{act.deadline}</span>
                </div>
              </div>
              <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded uppercase ${
                act.priority === 'high' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
              }`}>
                {act.priority}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Text / Manual Prompt Input */}
      <form onSubmit={handleCastCustomText} className="flex gap-2">
        <input
          type="text"
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          placeholder="Or type meeting points to synthesize..."
          className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-iqoo-orange"
        />
        <button
          type="submit"
          className="px-3 py-2 rounded-xl bg-slate-800 text-iqoo-orange hover:bg-slate-700 transition-all"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
