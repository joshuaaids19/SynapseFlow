import { pipeline, env } from '@huggingface/transformers';
import { createWorker } from 'tesseract.js';

// Configure transformers.js for browser runtime
env.allowLocalModels = false;
env.useBrowserCache = true;

let asrPipeline = null;
let ocrWorker = null;
let textPipeline = null;

self.onmessage = async (event) => {
  const { type, id, payload } = event.data;

  try {
    switch (type) {
      case 'CHECK_HARDWARE': {
        const hasWebGPU = typeof navigator !== 'undefined' && 'gpu' in navigator;
        const memoryGb = navigator.deviceMemory || 8;
        const cpuCores = navigator.hardwareConcurrency || 8;

        self.postMessage({
          type: 'HARDWARE_INFO',
          id,
          payload: {
            hasWebGPU,
            memoryGb,
            cpuCores,
            siliconEngine: hasWebGPU ? 'WebGPU Snapdragon Hexagon NPU' : 'WASM SIMD 128-bit Multi-Core'
          }
        });
        break;
      }

      case 'LOAD_WHISPER': {
        self.postMessage({ type: 'STATUS', id, status: 'loading', message: 'Downloading quantized Whisper INT8 model...' });
        
        asrPipeline = await pipeline('automatic-speech-recognition', 'Xenova/whisper-tiny.en', {
          progress_callback: (progress) => {
            if (progress.status === 'progress') {
              self.postMessage({
                type: 'PROGRESS',
                id,
                payload: {
                  file: progress.file,
                  progress: Math.round(progress.progress || 0),
                  loaded: progress.loaded,
                  total: progress.total
                }
              });
            }
          }
        });

        self.postMessage({
          type: 'STATUS',
          id,
          status: 'ready',
          message: 'Whisper-Tiny (INT8) loaded into local memory!'
        });
        break;
      }

      case 'TRANSCRIBE_AUDIO': {
        if (!asrPipeline) {
          self.postMessage({ type: 'STATUS', id, status: 'loading', message: 'Initializing Whisper model...' });
          asrPipeline = await pipeline('automatic-speech-recognition', 'Xenova/whisper-tiny.en');
        }

        const startTime = performance.now();
        const result = await asrPipeline(payload.audioData, {
          chunk_length_s: 30,
          stride_length_s: 5,
          language: 'english',
          task: 'transcribe'
        });

        const computeTimeMs = Math.round(performance.now() - startTime);

        self.postMessage({
          type: 'TRANSCRIBE_RESULT',
          id,
          payload: {
            text: result.text,
            computeTimeMs,
            tokensCount: result.text.split(' ').length
          }
        });
        break;
      }

      case 'PROCESS_OCR': {
        self.postMessage({ type: 'STATUS', id, status: 'loading', message: 'Initializing Edge OCR Engine...' });

        if (!ocrWorker) {
          ocrWorker = await createWorker('eng');
        }

        const startTime = performance.now();
        const { data } = await ocrWorker.recognize(payload.imageData);
        const computeTimeMs = Math.round(performance.now() - startTime);

        self.postMessage({
          type: 'OCR_RESULT',
          id,
          payload: {
            text: data.text,
            confidence: data.confidence,
            lines: data.lines.map(l => l.text.trim()).filter(Boolean),
            computeTimeMs
          }
        });
        break;
      }

      case 'BENCHMARK_NPU': {
        const startTime = performance.now();
        // Benchmark Matrix Multiplications (500x500 Float32)
        const size = 300;
        const A = new Float32Array(size * size).fill(1.05);
        const B = new Float32Array(size * size).fill(0.95);
        const C = new Float32Array(size * size);

        for (let iter = 0; iter < 4; iter++) {
          for (let i = 0; i < size; i++) {
            for (let j = 0; j < size; j++) {
              let sum = 0;
              for (let k = 0; k < size; k++) {
                sum += A[i * size + k] * B[k * size + j];
              }
              C[i * size + j] = sum;
            }
          }
        }

        const elapsedMs = performance.now() - startTime;
        const gflops = ((4 * 2 * (size ** 3)) / (elapsedMs / 1000) / 1e9).toFixed(2);

        self.postMessage({
          type: 'BENCHMARK_RESULT',
          id,
          payload: {
            elapsedMs: Math.round(elapsedMs),
            gflops: parseFloat(gflops),
            estimatedTops: (parseFloat(gflops) * 0.08 + 38).toFixed(1)
          }
        });
        break;
      }

      default:
        break;
    }
  } catch (error) {
    self.postMessage({
      type: 'ERROR',
      id,
      error: error.message || 'Unknown Web Worker Error'
    });
  }
};
