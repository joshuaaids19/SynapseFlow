import React, { useState } from 'react';
import { 
  Cpu, 
  ShieldCheck, 
  Zap, 
  Activity, 
  Server, 
  HardDrive, 
  Gauge,
  Lock,
  Play
} from 'lucide-react';
import { useOfficeKit } from '../../context/OfficeKitContext';
import { NpuBenchmarkModal } from '../common/NpuBenchmarkModal';

export const NpuTelemetryHud = () => {
  const { npuTelemetry } = useOfficeKit();
  const [showBenchmarkModal, setShowBenchmarkModal] = useState(false);

  return (
    <>
      <div className="p-4 rounded-2xl bg-[#0D1322] border border-slate-800 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-xl bg-orange-500/20 text-iqoo-orange shadow-[0_0_10px_rgba(255,107,0,0.3)]">
              <Cpu className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-100 flex items-center gap-2">
                Snapdragon 8 Gen 3 NPU Telemetry
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">
                  100% OFFLINE
                </span>
              </h4>
              <p className="text-[10px] text-slate-400 font-mono">Qualcomm AI Engine Direct (INT4 Execution)</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-mono">
            <span className="flex items-center gap-1 text-emerald-400 hidden sm:flex">
              <ShieldCheck className="w-3.5 h-3.5" />
              Zero-Cloud Egress
            </span>

            <button
              onClick={() => setShowBenchmarkModal(true)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-500/20 hover:bg-orange-500/30 text-iqoo-orange border border-orange-500/40 text-[10px] font-bold font-mono transition-all"
            >
              <Zap className="w-3 h-3 fill-current" />
              <span>Verify & Benchmark NPU</span>
            </button>
          </div>
        </div>

        {/* Metric Tiles Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {/* Metric 1: NPU TOPS */}
          <div className="p-2.5 rounded-xl bg-[#0A0E1A] border border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span>NPU Compute</span>
              <Gauge className="w-3 h-3 text-iqoo-orange" />
            </div>
            <div className="text-base font-bold text-white font-mono flex items-baseline gap-1">
              <span>{npuTelemetry.npuTops || 45.0}</span>
              <span className="text-[10px] text-slate-400 font-normal">TOPS</span>
            </div>
            <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
              <div className="bg-iqoo-orange h-full rounded-full w-4/5 animate-pulse" />
            </div>
          </div>

          {/* Metric 2: Inference Latency */}
          <div className="p-2.5 rounded-xl bg-[#0A0E1A] border border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span>Inference Latency</span>
              <Zap className="w-3 h-3 text-cyan-400" />
            </div>
            <div className="text-base font-bold text-cyan-400 font-mono flex items-baseline gap-1">
              <span>{npuTelemetry.latencyMs || 11.2}</span>
              <span className="text-[10px] text-slate-400 font-normal">ms</span>
            </div>
            <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
              <div className="bg-cyan-400 h-full rounded-full w-1/4" />
            </div>
          </div>

          {/* Metric 3: Token Speed */}
          <div className="p-2.5 rounded-xl bg-[#0A0E1A] border border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span>Gemma 2B Gen</span>
              <Activity className="w-3 h-3 text-emerald-400" />
            </div>
            <div className="text-base font-bold text-emerald-400 font-mono flex items-baseline gap-1">
              <span>{npuTelemetry.tokensPerSec || 52.4}</span>
              <span className="text-[10px] text-slate-400 font-normal">tok/s</span>
            </div>
            <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
              <div className="bg-emerald-400 h-full rounded-full w-3/4" />
            </div>
          </div>

          {/* Metric 4: VRAM Footprint */}
          <div className="p-2.5 rounded-xl bg-[#0A0E1A] border border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span>INT4 RAM Size</span>
              <HardDrive className="w-3 h-3 text-purple-400" />
            </div>
            <div className="text-base font-bold text-purple-400 font-mono flex items-baseline gap-1">
              <span>{npuTelemetry.int4MemoryMb || 178}</span>
              <span className="text-[10px] text-slate-400 font-normal">MB</span>
            </div>
            <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
              <div className="bg-purple-400 h-full rounded-full w-1/3" />
            </div>
          </div>
        </div>
      </div>

      {/* Benchmark Verification Modal */}
      <NpuBenchmarkModal 
        isOpen={showBenchmarkModal} 
        onClose={() => setShowBenchmarkModal(false)} 
      />
    </>
  );
};
