// Utility for web haptic vibration on mobile touch devices
export const triggerHapticFeedback = (pattern: number | number[] = 15) => {
  if (typeof window !== 'undefined' && 'navigator' in window && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore fallback if vibration fails or is disallowed
    }
  }
};
