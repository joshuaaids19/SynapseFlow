import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';
import { 
  Maximize2, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Copy, 
  Check, 
  Code2, 
  Sparkles, 
  Download, 
  Layers,
  Cpu
} from 'lucide-react';
import { useOfficeKit } from '../../context/OfficeKitContext';

mermaid.initialize({
  startOnLoad: false,
  theme: 'dark',
  securityLevel: 'loose',
  themeVariables: {
    darkMode: true,
    background: '#0F172A',
    primaryColor: '#1E293B',
    primaryTextColor: '#F8FAFC',
    primaryBorderColor: '#FF6B00',
    lineColor: '#38BDF8',
    secondaryColor: '#131B2E',
    tertiaryColor: '#0B0F19'
  }
});

export const MermaidCanvas = () => {
  const { activeDiagram, npuTelemetry } = useOfficeKit();
  const containerRef = useRef(null);
  const [svgContent, setSvgContent] = useState('');
  const [renderError, setRenderError] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [viewTab, setViewTab] = useState('diagram'); // 'diagram' | 'code' | 'explanation'
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const renderDiagram = async () => {
      if (!activeDiagram?.mermaidCode) return;
      try {
        setRenderError(null);
        const id = `mermaid-canvas-${Date.now()}`;
        const { svg } = await mermaid.render(id, activeDiagram.mermaidCode);
        if (isMounted) {
          setSvgContent(svg);
        }
      } catch (err) {
        console.error('Mermaid render error:', err);
        if (isMounted) {
          setRenderError(err.message || 'Syntax error rendering diagram');
        }
      }
    };

    renderDiagram();
    return () => {
      isMounted = false;
    };
  }, [activeDiagram?.mermaidCode, activeDiagram?.updatedAt]);

  const handleCopyCode = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleDownloadSvg = () => {
    if (!svgContent) return;
    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `synapseflow-${activeDiagram.title.toLowerCase().replace(/\s+/g, '-')}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full bg-[#0D1322] rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
      {/* Canvas Top Toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 text-xs">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-lg bg-purple-500/20 text-purple-400">
            <Layers className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-100 flex items-center gap-2">
              {activeDiagram.title || 'Vectorized Architecture Canvas'}
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300">
                Snap-to-PC
              </span>
            </h3>
          </div>
        </div>

        {/* View Toggle Tabs */}
        <div className="flex items-center gap-2">
          <div className="flex p-0.5 bg-slate-950 rounded-lg border border-slate-800 text-[11px] font-medium">
            <button
              onClick={() => setViewTab('diagram')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                viewTab === 'diagram' ? 'bg-iqoo-orange text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Interactive Graph
            </button>
            <button
              onClick={() => setViewTab('code')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                viewTab === 'code' ? 'bg-iqoo-orange text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Generated Code / AST
            </button>
            <button
              onClick={() => setViewTab('explanation')}
              className={`px-2.5 py-1 rounded-md transition-all ${
                viewTab === 'explanation' ? 'bg-iqoo-orange text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              NPU Vision Intel
            </button>
          </div>

          {/* Canvas Controls */}
          {viewTab === 'diagram' && (
            <div className="flex items-center gap-1 bg-slate-950 p-0.5 rounded-lg border border-slate-800">
              <button
                onClick={() => setZoom(prev => Math.min(prev + 0.15, 2.5))}
                className="p-1 text-slate-400 hover:text-white"
                title="Zoom In"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setZoom(prev => Math.max(prev - 0.15, 0.5))}
                className="p-1 text-slate-400 hover:text-white"
                title="Zoom Out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setZoom(1)}
                className="p-1 text-slate-400 hover:text-white"
                title="Reset Zoom"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleDownloadSvg}
                className="p-1 text-slate-400 hover:text-emerald-400"
                title="Download SVG"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main View Area */}
      <div className="flex-1 relative overflow-hidden bg-[#0A0E1A] flex items-center justify-center p-4">
        {/* Subtle dot grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#1E293B_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

        {viewTab === 'diagram' && (
          <div className="w-full h-full flex items-center justify-center overflow-auto">
            {renderError ? (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/40 text-red-300 text-xs font-mono max-w-md">
                <p className="font-bold mb-1">Diagram Parsing Notice:</p>
                <p>{renderError}</p>
              </div>
            ) : svgContent ? (
              <div
                ref={containerRef}
                className="transition-transform duration-150 ease-out origin-center flex items-center justify-center w-full h-full max-w-4xl"
                style={{ transform: `scale(${zoom})` }}
                dangerouslySetInnerHTML={{ __html: svgContent }}
              />
            ) : (
              <div className="text-center space-y-2 text-slate-500 font-mono text-xs">
                <Sparkles className="w-6 h-6 text-iqoo-orange mx-auto animate-spin" />
                <p>Generating interactive vector canvas from iQOO camera...</p>
              </div>
            )}
          </div>
        )}

        {viewTab === 'code' && (
          <div className="w-full h-full overflow-y-auto p-4 space-y-4">
            {/* Generated Code */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono text-cyan-400">TypeScript / React AST Code:</span>
                <button
                  onClick={() => handleCopyCode(activeDiagram.generatedCode)}
                  className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                >
                  {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
                </button>
              </div>
              <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto">
                {activeDiagram.generatedCode || '// No code stub generated'}
              </pre>
            </div>

            {/* Raw Mermaid Code */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono text-purple-400">Mermaid.js Definition:</span>
                <button
                  onClick={() => handleCopyCode(activeDiagram.mermaidCode)}
                  className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                >
                  <Copy className="w-3 h-3" />
                  <span>Copy Mermaid</span>
                </button>
              </div>
              <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-purple-300 overflow-x-auto">
                {activeDiagram.mermaidCode}
              </pre>
            </div>
          </div>
        )}

        {viewTab === 'explanation' && (
          <div className="w-full h-full overflow-y-auto p-6 space-y-4 max-w-2xl">
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-100">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span>Snapdragon NPU Edge Vision Analysis</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {activeDiagram.explanation}
              </p>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-[11px] font-mono">
                <div className="p-2 rounded-lg bg-slate-950 border border-slate-800/80">
                  <div className="text-slate-400">Vision Inference Time:</div>
                  <div className="text-emerald-400 font-bold">14.2 ms</div>
                </div>
                <div className="p-2 rounded-lg bg-slate-950 border border-slate-800/80">
                  <div className="text-slate-400">Contours Vectorized:</div>
                  <div className="text-cyan-400 font-bold">18 Nodes / 12 Edges</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
