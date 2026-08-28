// Preloaded high-fidelity demo scenarios for Hackathon live pitches
export const MEETING_PRESETS = [
  {
    id: 'sprint_planning',
    title: '🚀 Q3 Microservices & Database Migration',
    type: 'Engineering Standup',
    duration: '18s',
    audioTranscript: [
      { time: '0:01', speaker: 'Sarah (Lead Architect)', text: "Let's align on the v2 architecture. We need to decouple the user auth service and migrate PostgreSQL tables to Redis for hot caching." },
      { time: '0:06', speaker: 'David (Backend Dev)', text: "I can take the Redis caching layer. I'll benchmark throughput and push the PR by Thursday 5 PM." },
      { time: '0:11', speaker: 'Joshua (Fullstack)', text: "I'll handle the API Gateway rate limiting on the edge and write end-to-end integration tests." },
      { time: '0:15', speaker: 'Sarah (Lead Architect)', text: "Great. Action item: ensure zero-downtime database replication before deployment." }
    ],
    structuredOutput: {
      title: "Sprint Planning: v2 Service Decoupling",
      summary: "Team agreed on decoupling the user auth service and adopting Redis caching for hot data. David is leading Redis caching benchmarks, while Joshua is implementing edge rate limiting with full integration tests.",
      decisions: [
        "Migrate hot user session queries from Postgres to Redis cache",
        "Implement token-bucket rate limiting at API Gateway level",
        "Mandate zero-downtime replication strategy before v2 launch"
      ],
      actionItems: [
        { id: 'act-1', task: 'Benchmark and deploy Redis caching layer for auth tokens', assignee: 'David', priority: 'high', tag: 'Backend', status: 'todo', deadline: 'Thursday 5 PM' },
        { id: 'act-2', task: 'Implement edge API Gateway rate limiting with tests', assignee: 'Joshua', priority: 'high', tag: 'Gateway', status: 'in-progress', deadline: 'Friday EOD' },
        { id: 'act-3', task: 'Draft zero-downtime database replication runbook', assignee: 'Sarah', priority: 'medium', tag: 'DevOps', status: 'todo', deadline: 'Next Monday' }
      ],
      markdownNote: `# 🚀 Sprint Planning Sync — v2 Microservices Migration\n**Date:** August 28, 2026 | **Source:** Ambient iQOO NPU Copilot\n\n## 📌 Executive Summary\nDecouple monolithic auth into dedicated microservice with Redis caching for hot query optimization.\n\n## 🎯 Key Decisions\n- [x] Redis chosen for sub-5ms session lookups.\n- [x] Edge API Gateway will enforce token-bucket rate limits.\n- [x] Zero-downtime blue/green migration required.\n\n## 📋 Action Items Matrix\n| Task | Assignee | Priority | ETA |\n| :--- | :--- | :--- | :--- |\n| Redis cache implementation | @David | 🔴 HIGH | Thu 5:00 PM |\n| API Gateway rate limiter | @Joshua | 🔴 HIGH | Fri EOD |\n| Replication runbook | @Sarah | 🟡 MED | Mon Morning |`
    }
  },
  {
    id: 'product_design',
    title: '🎨 Mobile AI Assistant UX Review',
    type: 'Product & Design',
    duration: '14s',
    audioTranscript: [
      { time: '0:01', speaker: 'Priya (Product Lead)', text: "The cross-device sync latency needs to be under 20 milliseconds so the user feels an instant link between phone and laptop." },
      { time: '0:06', speaker: 'Alex (UI Engineer)', text: "I'll add the glowing orange iQOO ambient ring and haptic pulse when an item is cast to the PC workspace." },
      { time: '0:11', speaker: 'Priya (Product Lead)', text: "Perfect. Also ensure the one-tap whiteboard vectorizer has a direct copy-to-clipboard shortcut." }
    ],
    structuredOutput: {
      title: "UX Review: Sub-20ms Cross-Device Flow",
      summary: "Priya stressed sub-20ms latency perception. Alex is implementing glowing ambient feedback rings with haptic triggers for action dispatches.",
      decisions: [
        "Target end-to-end device-to-PC latency target: < 20ms",
        "Use iQOO signature orange glow animations for sync acknowledgement",
        "Add one-tap instant vector copy to clipboard"
      ],
      actionItems: [
        { id: 'act-4', task: 'Implement iQOO orange glow & haptic feedback on cast', assignee: 'Alex', priority: 'high', tag: 'UI/UX', status: 'done', deadline: 'Today' },
        { id: 'act-5', task: 'Optimize WebSocket payload compression for sub-20ms latency', assignee: 'Joshua', priority: 'high', tag: 'Infra', status: 'in-progress', deadline: 'Tomorrow' },
        { id: 'act-6', task: 'Add floating touch macro for 1-tap clipboard inject', assignee: 'Alex', priority: 'medium', tag: 'Mobile', status: 'todo', deadline: 'Friday' }
      ],
      markdownNote: `# 🎨 UX Review — SynapseFlow Cross-Device Haptics\n**Date:** August 28, 2026 | **Source:** Ambient iQOO NPU Copilot\n\n## 📌 Highlights\nRefining the sensory feedback loop during Phone-to-PC data casts.\n\n## ⚡ Engineering Specifications\n- **Target Latency:** 12ms WebSocket FastLink\n- **Visual Cue:** Animated Glowing Orange Border (#FF6B00)\n- **Macro Shortcuts:** 1-tap code copy`
    }
  },
  {
    id: 'security_postmortem',
    title: '🛡️ Zero-Cloud Edge Privacy Audit',
    type: 'Security Review',
    duration: '16s',
    audioTranscript: [
      { time: '0:01', speaker: 'Marcus (Security Officer)', text: "Under strict enterprise NDA, no meeting audio or internal whiteboard sketches can ever leave the local network." },
      { time: '0:07', speaker: 'Joshua (AI Lead)', text: "Confirmed. SynapseFlow executes 100% of Whisper STT and Gemma SLM directly on the Snapdragon NPU, with 0 outbound cloud telemetry." },
      { time: '0:13', speaker: 'Marcus (Security Officer)', text: "Approved. Mark the zero-cloud compliance criteria as verified for enterprise rollouts." }
    ],
    structuredOutput: {
      title: "Security Audit: 100% Local NPU Compliance",
      summary: "Security team verified that all inference remains strictly within on-device NPU silicon. Network egress is 0 bytes, making SynapseFlow compliant with enterprise banking and NDA requirements.",
      decisions: [
        "Enforce strict 0-cloud egress policy for all audio/visual streams",
        "All weights quantized to INT4/INT8 and stored on local device storage",
        "Certified for confidential enterprise and healthcare usage"
      ],
      actionItems: [
        { id: 'act-7', task: 'Validate offline air-gapped demo mode for hackathon judges', assignee: 'Joshua', priority: 'high', tag: 'Security', status: 'done', deadline: 'Immediate' },
        { id: 'act-8', task: 'Generate INT4 model verification hash report', assignee: 'David', priority: 'medium', tag: 'NPU Engine', status: 'todo', deadline: 'Thursday' }
      ],
      markdownNote: `# 🛡️ Security Audit — Zero-Cloud Edge Policy\n**Status:** PASSED (100% Local)\n\n## 🔒 Privacy Guarantees\n- **Cloud Egress:** 0.00 KB\n- **Model Execution:** Qualcomm Hexagon NPU\n- **Data Residency:** Ephemeral on-device RAM`
    }
  }
];

export const WHITEBOARD_PRESETS = [
  {
    id: 'microservices_architecture',
    title: 'System Architecture (Cloud + Edge)',
    category: 'Architecture',
    thumbnail: '⚡ Cloud-Edge Mesh',
    description: 'Physical whiteboard sketch showing client devices connecting through API Gateway to Microservices and Redis cache.',
    mermaidCode: `graph TD
    subgraph "iQOO Mobile Edge"
        Phone["📱 iQOO 13 Flagship"]
        NPU["⚡ Snapdragon NPU (Local Whisper + Gemma)"]
        Cam["📸 Edge Vision Parser"]
        Phone --> NPU
        Phone --> Cam
    end

    subgraph "iQOO Office Kit FastLink (Local Wi-Fi / USB)"
        WS["🛰️ Sub-15ms Local WebSocket Bridge"]
    end

    subgraph "Desktop PC Workspace"
        PC["💻 Laptop / Workstation"]
        IDE["📝 VS Code Extension"]
        Canvas["📊 Live Mermaid Canvas"]
        Kanban["✅ Live Task Board"]
        PC --> IDE
        PC --> Canvas
        PC --> Kanban
    end

    NPU -->|Structured JSON Stream| WS
    Cam -->|Vectorized Graph AST| WS
    WS -->|Realtime Ingest| PC

    style Phone fill:#131B2E,stroke:#FF6B00,stroke-width:2px,color:#fff
    style NPU fill:#1A243B,stroke:#38BDF8,stroke-width:2px,color:#fff
    style WS fill:#23304E,stroke:#34D399,stroke-width:2px,color:#fff
    style PC fill:#131B2E,stroke:#FF6B00,stroke-width:2px,color:#fff
    style Canvas fill:#1A243B,stroke:#A855F7,stroke-width:2px,color:#fff`,
    generatedCode: `// Generated Architecture Bridge Interface
export interface SynapseBridgeMessage {
  protocolVersion: '2.0.0';
  sourceDevice: 'iQOO-Snapdragon-NPU';
  payloadType: 'MEETING_TRANSLATION' | 'WHITEBOARD_AST' | 'CLIPBOARD_SYNC';
  npuComputeTimeMs: number;
  data: {
    astNodes: Array<{ id: string; label: string; type: string }>;
    connections: Array<{ from: string; to: string; label?: string }>;
  };
}`,
    explanation: "Vectorized 3 primary subgraphs: iQOO Mobile Edge with Snapdragon NPU, the local Office Kit FastLink, and the Desktop PC Workspace receiver."
  },
  {
    id: 'auth_sequence',
    title: 'OAuth 2.0 PKCE Auth Flow',
    category: 'Sequence Diagram',
    thumbnail: '🔑 Zero-Trust Auth',
    description: 'Handwritten sequence flow illustrating client authorization with PKCE code verifier and token exchange.',
    mermaidCode: `sequenceDiagram
    autonumber
    actor User as 👤 Developer
    participant Phone as 📱 iQOO Phone
    participant NPU as ⚡ On-Device NPU
    participant PC as 💻 PC Desktop IDE
    participant Service as 🏢 Internal API

    User->>Phone: Snap Whiteboard Sketch
    Phone->>NPU: MobileNet Edge Vision (14ms)
    NPU->>Phone: Generated Mermaid AST
    Phone->>PC: iQOO Office Kit FastLink Cast
    PC->>PC: Render Live Canvas & Copy AST
    PC->>Service: Commit Diagram to Docs Repo`,
    generatedCode: `async function castWhiteboardToPC(sketchAST: MermaidAST): Promise<SyncResult> {
  const payload = {
    timestamp: Date.now(),
    ast: sketchAST,
    format: 'mermaid-svg'
  };
  return await officeKitClient.emit('CANVAS_INJECT', payload);
}`,
    explanation: "Sequence diagram parsed from handwritten arrows showing mobile camera capture to PC IDE commit in 6 deterministic steps."
  },
  {
    id: 'react_component_wireframe',
    title: 'Desk Touch Deck UI Wireframe',
    category: 'UI Wireframe',
    thumbnail: '📱 Mobile Deck UI',
    description: 'Hand-drawn mobile layout with 4-button quick macro grid, waveform visualizer, and live clipboard badge.',
    mermaidCode: `classDiagram
    class SynapseMobileClient {
      +String deviceModel: iQOO 13
      +Boolean npuActive: true
      +startAmbientListening()
      +captureWhiteboard()
      +pushClipboardToPC()
    }
    class OfficeKitBridge {
      +Number port: 3001
      +broadcastEvent()
      +syncClipboard()
    }
    class DesktopWorkspace {
      +renderLiveNotes()
      +renderMermaidGraph()
      +updateKanbanTasks()
    }
    SynapseMobileClient --> OfficeKitBridge : FastLink WebSocket
    OfficeKitBridge --> DesktopWorkspace : Bi-Directional Stream`,
    generatedCode: `export const QuickMacroGrid = () => {
  return (
    <div className="grid grid-cols-2 gap-3 p-4 bg-slate-900 rounded-2xl border border-orange-500/30">
      <button className="btn-npu">🎙️ Mute / Transcribe</button>
      <button className="btn-npu">📸 Snap Whiteboard</button>
      <button className="btn-npu">📋 Push Clipboard</button>
      <button className="btn-npu">⚡ Focus Mode</button>
    </div>
  );
};`,
    explanation: "Converted hand-drawn UI mockups into object structure and responsive React component JSX."
  }
];
