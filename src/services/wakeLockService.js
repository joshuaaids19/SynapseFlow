// Screen WakeLock Service to keep the phone screen active while on the desk
class WakeLockService {
  constructor() {
    this.wakeLock = null;
    this.isActive = false;
    this.listeners = new Set();
    this.isSupported = typeof navigator !== 'undefined' && 'wakeLock' in navigator;

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', async () => {
        if (this.isActive && document.visibilityState === 'visible') {
          await this.requestWakeLock();
        }
      });
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach(cb => cb({ isActive: this.isActive, isSupported: this.isSupported }));
  }

  async requestWakeLock() {
    if (!this.isSupported) {
      this.isActive = true; // Virtual active state for non-supported browsers
      this.notify();
      return true;
    }

    try {
      this.wakeLock = await navigator.wakeLock.request('screen');
      this.isActive = true;

      this.wakeLock.addEventListener('release', () => {
        this.isActive = false;
        this.notify();
      });

      this.notify();
      return true;
    } catch (err) {
      console.warn('WakeLock request notice:', err);
      this.isActive = false;
      this.notify();
      return false;
    }
  }

  async releaseWakeLock() {
    if (this.wakeLock) {
      await this.wakeLock.release();
      this.wakeLock = null;
    }
    this.isActive = false;
    this.notify();
  }

  async toggle() {
    if (this.isActive) {
      await this.releaseWakeLock();
    } else {
      await this.requestWakeLock();
    }
    return this.isActive;
  }
}

export const wakeLockService = new WakeLockService();
