import express from 'express';
import http from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import cors from 'cors';
import os from 'os';
import { MEETING_PRESETS, WHITEBOARD_PRESETS } from './presets.js';
import { localAiEngine } from './localAiEngine.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json({ limit: '15mb' }));

// Helper to get local network IP for real phone connection
function getLocalIp() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name] || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

// Global in-memory state representing the synced workspace
let globalState = {
  activeMeeting: {
    presetId: 'sprint_planning',
    title: MEETING_PRESETS[0].structuredOutput.title,
    summary: MEETING_PRESETS[0].structuredOutput.summary,
    decisions: MEETING_PRESETS[0].structuredOutput.decisions,
    actionItems: MEETING_PRESETS[0].structuredOutput.actionItems,
    markdownNote: MEETING_PRESETS[0].structuredOutput.markdownNote,
    isStreaming: false,
    liveTranscript: ""
  },
  activeDiagram: {
    presetId: 'microservices_architecture',
    title: WHITEBOARD_PRESETS[0].title,
    mermaidCode: WHITEBOARD_PRESETS[0].mermaidCode,
    generatedCode: WHITEBOARD_PRESETS[0].generatedCode,
    explanation: WHITEBOARD_PRESETS[0].explanation,
    updatedAt: Date.now()
  },
  clipboardHistory: [
    {
      id: 'clip-1',
      content: 'import { iQOOOfficeKit } from "@iqoo/fastlink";',
      type: 'code',
      source: 'iQOO Phone',
      timestamp: new Date(Date.now() - 60000).toLocaleTimeString()
    },
    {
      id: 'clip-2',
      content: 'Action Item: Deploy Redis session cache by Thursday 5 PM',
      type: 'text',
      source: 'Snapdragon NPU Copilot',
      timestamp: new Date(Date.now() - 30000).toLocaleTimeString()
    }
  ],
  npuTelemetry: localAiEngine.generateTelemetry(11.2, 120),
  connectedDevices: {
    mobile: 0,
    desktop: 0
  }
};

// API Endpoints
app.get('/api/info', (req, res) => {
  const localIp = getLocalIp();
  res.json({
    appName: "SynapseFlow AI",
    version: "2.0.0",
    bridgeStatus: "ONLINE",
    localIp: localIp,
    mobileUrl: `http://${localIp}:3000/mobile`,
    presets: {
      meetings: MEETING_PRESETS.map(m => ({ id: m.id, title: m.title, type: m.type, duration: m.duration })),
      whiteboards: WHITEBOARD_PRESETS.map(w => ({ id: w.id, title: w.title, category: w.category, thumbnail: w.thumbnail }))
    }
  });
});

app.get('/api/state', (req, res) => {
  res.json(globalState);
});

// Create HTTP and WebSocket Server
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

function broadcast(type, payload, senderWs = null) {
  const message = JSON.stringify({ type, payload, timestamp: Date.now() });
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

wss.on('connection', (ws) => {
  let clientRole = 'unknown';

  ws.on('message', (data) => {
    try {
      const parsed = JSON.parse(data.toString());
      const { type, payload } = parsed;

      switch (type) {
        case 'REGISTER_CLIENT': {
          clientRole = payload.role; // 'mobile' | 'desktop'
          if (clientRole === 'mobile') globalState.connectedDevices.mobile++;
          if (clientRole === 'desktop') globalState.connectedDevices.desktop++;

          // Send immediate current state
          ws.send(JSON.stringify({
            type: 'INIT_STATE',
            payload: globalState,
            timestamp: Date.now()
          }));

          broadcast('DEVICES_UPDATED', globalState.connectedDevices);
          break;
        }

        case 'PROCESS_AUDIO_PRESET': {
          const result = localAiEngine.processAudioTranscript(null, payload.presetId);
          globalState.activeMeeting = {
            presetId: payload.presetId,
            ...result,
            isStreaming: false,
            liveTranscript: ""
          };
          globalState.npuTelemetry = result.npuTelemetry;

          broadcast('MEETING_UPDATE', globalState.activeMeeting);
          broadcast('TELEMETRY_UPDATE', globalState.npuTelemetry);
          break;
        }

        case 'PROCESS_LIVE_SPEECH': {
          const result = localAiEngine.processAudioTranscript(payload.transcriptText, null);
          globalState.activeMeeting = {
            presetId: 'live_custom',
            ...result,
            isStreaming: false,
            liveTranscript: payload.transcriptText
          };
          globalState.npuTelemetry = result.npuTelemetry;

          broadcast('MEETING_UPDATE', globalState.activeMeeting);
          broadcast('TELEMETRY_UPDATE', globalState.npuTelemetry);
          break;
        }

        case 'VECTORIZE_WHITEBOARD': {
          const result = localAiEngine.vectorizeWhiteboard(payload.presetId, payload.customImageData);
          globalState.activeDiagram = {
            presetId: payload.presetId || 'custom_snap',
            title: result.title,
            mermaidCode: result.mermaidCode,
            generatedCode: result.generatedCode,
            explanation: result.explanation,
            updatedAt: Date.now()
          };
          globalState.npuTelemetry = result.npuTelemetry;

          broadcast('CANVAS_INJECT', globalState.activeDiagram);
          broadcast('TELEMETRY_UPDATE', globalState.npuTelemetry);
          break;
        }

        case 'PUSH_CLIPBOARD': {
          const newClip = {
            id: `clip-${Date.now()}`,
            content: payload.content,
            type: payload.type || 'text',
            source: payload.source || (clientRole === 'mobile' ? 'iQOO Phone' : 'PC Desktop'),
            timestamp: new Date().toLocaleTimeString()
          };
          globalState.clipboardHistory.unshift(newClip);
          if (globalState.clipboardHistory.length > 20) globalState.clipboardHistory.pop();

          broadcast('CLIPBOARD_UPDATE', {
            newClip,
            allClips: globalState.clipboardHistory
          });
          break;
        }

        case 'UPDATE_TASK_STATUS': {
          const { taskId, newStatus } = payload;
          if (globalState.activeMeeting.actionItems) {
            const task = globalState.activeMeeting.actionItems.find(t => t.id === taskId);
            if (task) {
              task.status = newStatus;
              broadcast('TASKS_UPDATED', globalState.activeMeeting.actionItems);
            }
          }
          break;
        }

        case 'TRIGGER_MACRO': {
          broadcast('MACRO_EXECUTED', payload);
          break;
        }

        default:
          break;
      }
    } catch (err) {
      console.error('Error handling WebSocket message:', err);
    }
  });

  ws.on('close', () => {
    if (clientRole === 'mobile' && globalState.connectedDevices.mobile > 0) globalState.connectedDevices.mobile--;
    if (clientRole === 'desktop' && globalState.connectedDevices.desktop > 0) globalState.connectedDevices.desktop--;
    broadcast('DEVICES_UPDATED', globalState.connectedDevices);
  });
});

server.listen(PORT, () => {
  const localIp = getLocalIp();
  console.log(`\n========================================================`);
  console.log(`⚡ SynapseFlow AI Bridge Server running on port ${PORT}`);
  console.log(`💻 PC Desktop Workspace : http://localhost:3000`);
  console.log(`📱 iQOO Mobile Copilot   : http://${localIp}:3000/mobile`);
  console.log(`🛰️ WebSocket FastLink   : ws://localhost:${PORT}`);
  console.log(`========================================================\n`);
});
