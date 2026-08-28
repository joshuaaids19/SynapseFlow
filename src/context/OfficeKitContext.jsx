import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

const OfficeKitContext = createContext(null);

export const OfficeKitProvider = ({ children, initialRole = 'desktop' }) => {
  const [role, setRole] = useState(initialRole);
  const [isConnected, setIsConnected] = useState(false);
  const [latency, setLatency] = useState(11.4);
  const [serverInfo, setServerInfo] = useState({
    localIp: window.location.hostname,
    mobileUrl: `http://${window.location.hostname}:3000/mobile`,
    presets: { meetings: [], whiteboards: [] }
  });

  const [activeMeeting, setActiveMeeting] = useState({
    presetId: 'sprint_planning',
    title: 'Sprint Planning Sync',
    summary: 'Initializing ambient copilot...',
    decisions: [],
    actionItems: [],
    markdownNote: '',
    isStreaming: false,
    liveTranscript: ''
  });

  const [activeDiagram, setActiveDiagram] = useState({
    presetId: 'microservices_architecture',
    title: 'System Architecture (Cloud + Edge)',
    mermaidCode: 'graph TD\n  Phone["📱 iQOO 13 Flagship"] --> NPU["⚡ Snapdragon NPU"]\n  NPU --> PC["💻 PC Workspace"]',
    generatedCode: '',
    explanation: 'Awaiting edge vision vectorization...',
    updatedAt: Date.now()
  });

  const [clipboardHistory, setClipboardHistory] = useState([]);
  const [npuTelemetry, setNpuTelemetry] = useState({
    latencyMs: 11.2,
    npuTops: 45.0,
    tokensPerSec: 52.4,
    int4MemoryMb: 178,
    cloudBandwidthKb: 0.0,
    privacyState: '100% AIR-GAPPED (OFFLINE)',
    siliconEngine: 'Qualcomm AI Engine Direct (INT4)'
  });

  const [connectedDevices, setConnectedDevices] = useState({ mobile: 0, desktop: 0 });
  const [isSimulatingAudio, setIsSimulatingAudio] = useState(false);
  const [simulatedSpeaker, setSimulatedSpeaker] = useState('');
  const [liveMicActive, setLiveMicActive] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [recentCastNotification, setRecentCastNotification] = useState(null);

  const wsRef = useRef(null);
  const recognitionRef = useRef(null);

  // Fetch initial info from Express server
  useEffect(() => {
    fetch('/api/info')
      .then(res => res.json())
      .then(data => {
        setServerInfo(data);
      })
      .catch(err => {
        console.warn('Could not fetch /api/info directly:', err);
      });
  }, []);

  // WebSocket Connection Lifecycle
  useEffect(() => {
    const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsHost = window.location.hostname;
    // Connect directly to backend port 3001 if testing on local, or via Vite proxy
    const wsUrl = `${wsProtocol}//${wsHost}:3001`;

    const connectWs = () => {
      try {
        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onopen = () => {
          setIsConnected(true);
          ws.send(JSON.stringify({
            type: 'REGISTER_CLIENT',
            payload: { role }
          }));
        };

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            const { type, payload } = data;

            switch (type) {
              case 'INIT_STATE':
                if (payload.activeMeeting) setActiveMeeting(payload.activeMeeting);
                if (payload.activeDiagram) setActiveDiagram(payload.activeDiagram);
                if (payload.clipboardHistory) setClipboardHistory(payload.clipboardHistory);
                if (payload.npuTelemetry) setNpuTelemetry(payload.npuTelemetry);
                if (payload.connectedDevices) setConnectedDevices(payload.connectedDevices);
                break;

              case 'MEETING_UPDATE':
                setActiveMeeting(payload);
                triggerSyncEffect('🎙️ Ambient Meeting Notes Synced to PC');
                break;

              case 'CANVAS_INJECT':
                setActiveDiagram(payload);
                triggerSyncEffect('📸 Whiteboard Vector Cast to PC Workspace');
                break;

              case 'CLIPBOARD_UPDATE':
                setClipboardHistory(payload.allClips || []);
                triggerSyncEffect(`📋 Clipboard Copied: "${(payload.newClip?.content || '').slice(0, 30)}..."`);
                break;

              case 'TASKS_UPDATED':
                setActiveMeeting(prev => ({ ...prev, actionItems: payload }));
                break;

              case 'TELEMETRY_UPDATE':
                setNpuTelemetry(payload);
                setLatency(payload.latencyMs || 11.4);
                break;

              case 'DEVICES_UPDATED':
                setConnectedDevices(payload);
                break;

              case 'MACRO_EXECUTED':
                triggerSyncEffect(`⚡ Macro Triggered: ${payload.name}`);
                break;

              default:
                break;
            }
          } catch (e) {
            console.error('Error parsing WS frame:', e);
          }
        };

        ws.onclose = () => {
          setIsConnected(false);
          // Try reconnect after 2.5s
          setTimeout(connectWs, 2500);
        };

        ws.onerror = (err) => {
          console.warn('WS connection notice:', err);
          ws.close();
        };
      } catch (err) {
        console.error('Failed to create WebSocket:', err);
        setTimeout(connectWs, 3000);
      }
    };

    connectWs();

    return () => {
      if (wsRef.current) wsRef.current.close();
    };
  }, [role]);

  // Visual Sync & Confetti Indicator
  const triggerSyncEffect = (message) => {
    setRecentCastNotification(message);
    setTimeout(() => setRecentCastNotification(null), 3500);
  };

  const sendPacket = (type, payload) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type, payload }));
    }
  };

  // 1. Audio Presets Simulation with realistic staggered speech playback
  const runAudioSimulation = async (presetId) => {
    setIsSimulatingAudio(true);
    const preset = serverInfo.presets?.meetings?.find(m => m.id === presetId) || { id: presetId };

    // Fetch full preset data from local AI engine logic
    sendPacket('PROCESS_AUDIO_PRESET', { presetId });

    setTimeout(() => {
      setIsSimulatingAudio(false);
      setSimulatedSpeaker('');
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#FF6B00', '#38BDF8', '#34D399']
      });
    }, 1200);
  };

  // 2. Real Microphone Web Speech API capture
  const toggleLiveMic = () => {
    if (liveMicActive) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setLiveMicActive(false);
      if (liveTranscript.trim()) {
        sendPacket('PROCESS_LIVE_SPEECH', { transcriptText: liveTranscript });
      }
    } else {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
        alert("Web Speech API is not supported in this browser. Please use the simulated meeting audio presets!");
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setLiveMicActive(true);
        setLiveTranscript('');
      };

      recognition.onresult = (event) => {
        let interim = '';
        let final = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            final += event.results[i][0].transcript + ' ';
          } else {
            interim += event.results[i][0].transcript;
          }
        }
        const combined = final + interim;
        setLiveTranscript(combined);
      };

      recognition.onerror = (e) => {
        console.error('Speech recognition error:', e);
        setLiveMicActive(false);
      };

      recognition.onend = () => {
        setLiveMicActive(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    }
  };

  // 3. Whiteboard Vectorizer Trigger
  const castWhiteboard = (presetId) => {
    sendPacket('VECTORIZE_WHITEBOARD', { presetId });
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF6B00', '#A855F7', '#38BDF8']
    });
  };

  // 4. Smart Clipboard Push
  const pushClipboardItem = (content, type = 'text') => {
    sendPacket('PUSH_CLIPBOARD', {
      content,
      type,
      source: role === 'mobile' ? 'iQOO Phone' : 'PC Desktop'
    });
  };

  // 5. Update Task Status
  const updateTaskStatus = (taskId, newStatus) => {
    sendPacket('UPDATE_TASK_STATUS', { taskId, newStatus });
  };

  // 6. Macro Trigger
  const triggerMacro = (name, action) => {
    sendPacket('TRIGGER_MACRO', { name, action, timestamp: Date.now() });
  };

  return (
    <OfficeKitContext.Provider
      value={{
        role,
        setRole,
        isConnected,
        latency,
        serverInfo,
        activeMeeting,
        activeDiagram,
        clipboardHistory,
        npuTelemetry,
        connectedDevices,
        isSimulatingAudio,
        simulatedSpeaker,
        liveMicActive,
        liveTranscript,
        recentCastNotification,
        runAudioSimulation,
        toggleLiveMic,
        castWhiteboard,
        pushClipboardItem,
        updateTaskStatus,
        triggerMacro,
        sendPacket
      }}
    >
      {children}
    </OfficeKitContext.Provider>
  );
};

export const useOfficeKit = () => {
  const context = useContext(OfficeKitContext);
  if (!context) {
    throw new Error('useOfficeKit must be used within an OfficeKitProvider');
  }
  return context;
};
