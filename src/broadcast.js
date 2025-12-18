// Small BroadcastChannel helper with window-fallback
const CHANNEL_NAME = 'myspeed_channel';

let bc = null;
try {
  if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
    bc = new BroadcastChannel(CHANNEL_NAME);
  }
} catch (e) {
  bc = null;
}

export function sendDataUpdated() {
  // prefer BroadcastChannel
  if (bc) {
    try { bc.postMessage({ type: 'dataUpdated' }); } catch (e) { /* ignore */ }
  }
  // always also dispatch a window event for same-tab listeners
  try { window.dispatchEvent(new Event('dataUpdated')); } catch (e) { /* ignore */ }
}

export function listenDataUpdated(cb) {
  // BroadcastChannel listener
  if (bc) {
    const handler = (ev) => {
      if (ev && ev.data && ev.data.type === 'dataUpdated') cb();
    };
    bc.addEventListener('message', handler);
    // return unsubscribe
    return () => bc.removeEventListener('message', handler);
  }
  // fallback to window event
  window.addEventListener('dataUpdated', cb);
  return () => window.removeEventListener('dataUpdated', cb);
}

export function sendNotification(message, severity = 'success') {
  try { window.dispatchEvent(new CustomEvent('notify', { detail: { message, severity } })); } catch (e) { /* ignore */ }
}
