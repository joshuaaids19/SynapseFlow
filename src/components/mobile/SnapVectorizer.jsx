import React, { useState, useRef } from 'react';
import { 
  Camera, 
  Scan, 
  Sparkles, 
  Check, 
  Code2, 
  Layers, 
  Send, 
  Zap, 
  Cpu, 
  RefreshCw,
  Eye
} from 'lucide-react';
import { useOfficeKit } from '../../context/OfficeKitContext';

export const SnapVectorizer = () => {
  const { castWhiteboard, activeDiagram } = useOfficeKit();
  const [selectedWhiteboardId, setSelectedWhiteboardId] = useState('microservices_architecture');
  const [isScanning, setIsScanning] = useState(false);
  const [useWebcam, setUseWebcam] = useState(false);
  const videoRef = useRef(null);

  const presets = [
    {
      id: 'microservices_architecture',
      title: '⚡ System Architecture',
      subtitle: 'Directed Graph & Microservices',
      badge: 'Graph TD'
    },
    {
      id: 'auth_sequence',
      title: '🔑 OAuth 2.0 PKCE Flow',
      subtitle: 'Handwritten Sequence Flow',
      badge: 'Sequence'
    },
    {
      id: 'react_component_wireframe',
      title: '📱 Mobile Deck Wireframe',
      subtitle: 'UI Wireframe to React JSX',
      badge: 'Class & UI'
    }
  ];

  const handleTriggerScan = (presetId) => {
    setSelectedWhiteboardId(presetId);
    setIsScanning(true);

    setTimeout(() => {
      castWhiteboard(presetId);
      setIsScanning(false);
    }, 900);
  };

  const toggleCamera = async () => {
    if (useWebcam) {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach(track => track.stop());
      }
      setUseWebcam(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setUseWebcam(true);
        setTimeout(() => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        }, 100);
      } catch (err) {
        alert("Camera permission denied or camera not available. Using sample whiteboard presets!");
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
            <Scan className="w-4 h-4 text-iqoo-orange" />
            Snap-to-Workspace Vision
          </h2>
          <p className="text-[11px] text-slate-400">Edge OCR & Mermaid.js Vectorizer</p>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/30 text-[10px] font-mono">
          MobileNet Vision
        </span>
      </div>

      {/* Camera Viewfinder Card */}
      <div className="relative rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-xl aspect-[4/3] flex flex-col items-center justify-center">
        {/* Live Webcam Stream or Holographic Wireframe Viewfinder */}
        {useWebcam ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="relative w-full h-full bg-gradient-to-b from-[#0F172A] to-[#080C14] flex flex-col items-center justify-center p-4">
            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B_1px,transparent_1px),linear-gradient(to_bottom,#1E293B_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-30 pointer-events-none" />

            {/* Simulated Whiteboard Sketch Preview */}
            <div className="z-10 text-center space-y-2">
              <div className="inline-flex p-3 rounded-2xl bg-orange-500/10 border border-orange-500/30 text-iqoo-orange shadow-inner">
                <Camera className="w-8 h-8 animate-pulse" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-200">
                  {presets.find(p => p.id === selectedWhiteboardId)?.title || 'Whiteboard Viewfinder'}
                </h4>
                <p className="text-[10px] text-slate-400 font-mono">Snap paper sketch or whiteboard</p>
              </div>
            </div>
          </div>
        )}

        {/* Viewfinder Target Reticle Corners */}
        <div className="absolute inset-4 pointer-events-none z-20">
          <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-iqoo-orange" />
          <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-iqoo-orange" />
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-iqoo-orange" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-iqoo-orange" />

          {/* Laser Scan Line during active scan */}
          {isScanning && (
            <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#38BDF8] animate-laser-scan" />
          )}
        </div>

        {/* Action Bar inside Viewfinder */}
        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between z-30">
          <button
            onClick={toggleCamera}
            className="px-2.5 py-1 rounded-lg bg-slate-900/80 backdrop-blur-md text-[10px] font-mono text-slate-300 border border-slate-700 hover:text-white flex items-center gap-1"
          >
            <Eye className="w-3 h-3 text-cyan-400" />
            {useWebcam ? 'Use Sample' : 'Live Webcam'}
          </button>

          <button
            onClick={() => handleTriggerScan(selectedWhiteboardId)}
            disabled={isScanning}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-iqoo-orange hover:bg-orange-500 text-white text-xs font-bold shadow-[0_0_15px_rgba(255,107,0,0.5)] transition-all"
          >
            {isScanning ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>NPU Parsing...</span>
              </>
            ) : (
              <>
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>Snap & Cast to PC</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Preset Whiteboard Selection Grid */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-slate-300">Whiteboard Sample Sketches</span>
        
        <div className="space-y-2">
          {presets.map((preset) => (
            <button
              key={preset.id}
              onClick={() => handleTriggerScan(preset.id)}
              className={`w-full p-2.5 rounded-xl text-left border transition-all flex items-center justify-between ${
                selectedWhiteboardId === preset.id
                  ? 'bg-purple-500/10 border-purple-500/60 shadow-[0_0_12px_rgba(168,85,247,0.2)]'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-purple-500/20 text-purple-400">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-200">{preset.title}</div>
                  <div className="text-[10px] text-slate-400">{preset.subtitle}</div>
                </div>
              </div>

              <span className="text-[9px] px-2 py-0.5 rounded bg-slate-800 text-purple-300 font-mono">
                {preset.badge}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Active Vectorization Output Card */}
      <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            Active Vector AST
          </span>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono">
            Cast to Laptop Live
          </span>
        </div>

        <div className="p-2 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-[10px] text-slate-300 max-h-24 overflow-y-auto">
          <pre className="text-emerald-400">{activeDiagram.mermaidCode.slice(0, 180)}...</pre>
        </div>
      </div>
    </div>
  );
};
