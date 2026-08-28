// Edge AI Service wrapping Web Worker and browser-native models
class EdgeAiService {
  constructor() {
    this.worker = null;
    this.callbacks = new Map();
    this.modelStatus = {
      whisper: 'unloaded', // 'unloaded' | 'loading' | 'ready' | 'error'
      ocr: 'unloaded',
      progress: 0,
      statusMessage: 'Ready to initialize edge models'
    };
    this.listeners = new Set();
    this.initWorker();
  }

  initWorker() {
    try {
      this.worker = new Worker(
        new URL('../workers/aiWorker.js', import.meta.url),
        { type: 'module' }
      );

      this.worker.onmessage = (event) => {
        const { type, id, payload, status, message, error } = event.data;

        if (type === 'STATUS') {
          this.modelStatus.statusMessage = message;
          if (status) this.modelStatus.whisper = status;
          this.notifyListeners();
        } else if (type === 'PROGRESS') {
          this.modelStatus.progress = payload.progress;
          this.modelStatus.statusMessage = `Downloading ${payload.file || 'weights'}: ${payload.progress}%`;
          this.notifyListeners();
        }

        if (id && this.callbacks.has(id)) {
          const { resolve, reject } = this.callbacks.get(id);
          this.callbacks.delete(id);

          if (type === 'ERROR') {
            reject(new Error(error));
          } else {
            resolve(payload);
          }
        }
      };

      this.worker.onerror = (err) => {
        console.error('Edge AI Worker Error:', err);
      };
    } catch (e) {
      console.warn('Web Worker not supported or failed to initialize:', e);
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notifyListeners() {
    this.listeners.forEach(cb => cb(this.modelStatus));
  }

  sendMessage(type, payload = {}) {
    return new Promise((resolve, reject) => {
      const id = `req-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
      this.callbacks.set(id, { resolve, reject });

      if (this.worker) {
        this.worker.postMessage({ type, id, payload });
      } else {
        reject(new Error('Worker not initialized'));
      }
    });
  }

  // Preload Whisper Tiny model
  async loadWhisper() {
    this.modelStatus.whisper = 'loading';
    this.notifyListeners();
    return await this.sendMessage('LOAD_WHISPER');
  }

  // Transcribe Float32Array Audio / AudioBuffer
  async transcribeAudio(audioData) {
    return await this.sendMessage('TRANSCRIBE_AUDIO', { audioData });
  }

  // Recognize text from Whiteboard Image
  async processOcr(imageData) {
    return await this.sendMessage('PROCESS_OCR', { imageData });
  }

  // Run Matrix / Compute Benchmark
  async runBenchmark() {
    return await this.sendMessage('BENCHMARK_NPU');
  }

  // Get Hardware Capability
  async getHardwareInfo() {
    return await this.sendMessage('CHECK_HARDWARE');
  }
}

export const edgeAiService = new EdgeAiService();
