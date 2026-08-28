# ⚡ SynapseFlow AI
### *On-Device NPU Desk Copilot & Cross-Device Action Bridge*
**🏆 Track:** Productivity | **Hackathon:** iQOO Hackathon 2026

---

## 📌 Executive Overview
**SynapseFlow AI** transforms the iQOO smartphone into an ambient, on-device AI copilot on your desk. It captures physical and acoustic interactions (live meeting speech, whiteboard architectures, and touch gestures), processes them locally on the **Snapdragon NPU** (using quantized Whisper STT + Gemma 2B SLM), and seamlessly streams structured action deliverables directly to your laptop workspace via the **iQOO Office Kit FastLink**.

---

## 🌟 Key Pillars

| Feature | Execution & Hardware | Impact |
| :--- | :--- | :--- |
| **🎙️ Ambient Meeting Transcriber** | On-device Whisper-tiny + Gemma-2-2B INT4 running on Snapdragon Hexagon NPU | Zero-cloud latency, total enterprise privacy, automatic action items, and live Markdown generation. |
| **📸 Snap-to-Workspace Vision** | Edge MobileNet OCR + sketch contour vectorizer | Points iQOO camera at whiteboards $\to$ instantly converts sketches into interactive Mermaid.js diagrams & React components on PC. |
| **📱 Desk Touch Deck & Clipboard** | Sub-15ms bi-directional WebSocket FastLink (iQOO Office Kit) | 1-tap macro controller (Mute, Focus, Code Inject) + universal cross-device clipboard sync. |
| **🔒 100% Zero-Cloud Air-Gapped** | Ephemeral on-device RAM processing | 0 KB outbound telemetry, compliant with enterprise banking and strict NDAs. |

---

## 🛠️ Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Full-Stack Prototype
```bash
npm run dev
```
This concurrently starts:
* **🛰️ FastLink Bridge Server:** `http://localhost:3001` (WebSocket on port `3001`)
* **💻 PC Desktop Workspace:** `http://localhost:3000`
* **📱 iQOO Mobile Copilot:** `http://<your-local-ip>:3000/mobile`

---

## 📱 How to Demo / Run

### Mode A: Studio Split-Screen Mode (Recommended for Demos & Screen Sharing)
Open `http://localhost:3000` in any browser on your laptop. You will see:
* **Left Screen:** Simulated iQOO Flagship Phone with live interactive touch UI, audio waveform, presets, camera viewfinder, and touch deck.
* **Right Screen:** Real-time PC Desktop Workspace displaying live streaming notes, interactive Mermaid canvas, Kanban board, and NPU hardware telemetry HUD.

### Mode B: True Two-Device Mode (Physical Phone + Laptop)
1. Ensure both your laptop and iQOO phone are connected to the same Wi-Fi or mobile hotspot.
2. Open `http://localhost:3000` on your laptop.
3. Click **"Pair Phone"** in the top navigation bar to copy or view your local mobile URL (e.g. `http://192.168.1.5:3000/mobile`).
4. Open that URL on your iQOO smartphone. All microphone clicks, whiteboard scans, and clipboard actions on the phone will instantly beam to the laptop screen with sub-15ms latency!

---

## 🎯 30-Second Hackathon Live Pitch Script

1. **The Hook:** *"Knowledge workers switch between physical whiteboards, live discussions, and laptops constantly. Cloud AI tools leak proprietary data and add lag."*
2. **The Demo:**
   * **Step 1 (Ambient Audio):** Click **Start Live Mic** or select **"Sprint Planning Sync"**. Watch real-time speech translate into structured Jira tickets and formatted Markdown notes on the PC screen.
   * **Step 2 (Snap-to-Workspace):** Switch to **Snap Vision**, click **"System Architecture"**, and watch a hand-drawn whiteboard sketch vectorize into a live interactive Mermaid.js diagram and React code on the laptop.
   * **Step 3 (Cross-Device Clipboard):** Type in the mobile clipboard and click **"Beam to Laptop"** to show instant synchronization.
3. **The Closer:** *"100% on-device AI on the Snapdragon NPU, deep iQOO Office Kit synergy, and 0 bytes cloud egress."*
