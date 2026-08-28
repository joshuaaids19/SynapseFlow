// Native Haptic Feedback service using Vibration API
class HapticService {
  constructor() {
    this.isSupported = typeof navigator !== 'undefined' && 'vibrate' in navigator;
  }

  // Light tactile click (for button taps / tab switches)
  light() {
    if (this.isSupported) {
      navigator.vibrate(12);
    }
  }

  // Medium pulse (for macro triggers / clipboard copy)
  medium() {
    if (this.isSupported) {
      navigator.vibrate([20, 30, 20]);
    }
  }

  // Double pulse (for casting whiteboard / syncing notes to PC)
  success() {
    if (this.isSupported) {
      navigator.vibrate([30, 50, 40]);
    }
  }

  // Urgent pulse (for warnings or errors)
  warning() {
    if (this.isSupported) {
      navigator.vibrate([60, 40, 60]);
    }
  }
}

export const haptic = new HapticService();
