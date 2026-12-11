import React, { useEffect, useState } from 'react';
import { Bell, BellOff, X } from 'lucide-react';

const DISMISS_KEY = 'faliz-notification-prompt-dismissed';

export const NotificationPermissionPrompt: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (window.localStorage.getItem(DISMISS_KEY) === '1') return;
    if (window.Notification.permission === 'default') setVisible(true);
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    window.localStorage.setItem(DISMISS_KEY, '1');
    setVisible(false);
  };

  const requestPermission = async () => {
    setBusy(true);
    try {
      const result = await window.Notification.requestPermission();
      if (result === 'granted') {
        new window.Notification('FALIZ MUSIC notifications enabled', {
          body: 'You can now receive supported player updates in this browser.',
        });
      }
    } finally {
      setBusy(false);
      dismiss();
    }
  };

  return (
    <section
      role="dialog"
      aria-label="Allow FALIZ MUSIC notifications"
      className="fixed top-4 left-4 right-4 z-40 mx-auto max-w-sm rounded-2xl glass-surface-elevated p-4 shadow-2xl"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#A855F7]/20 text-[#E9D5FF] flex items-center justify-center shrink-0">
          <Bell className="w-5 h-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h2 className="text-sm font-semibold text-white">Allow player notifications?</h2>
            <button
              type="button"
              aria-label="Dismiss notification permission prompt"
              onClick={dismiss}
              className="text-[#C4B5FD] hover:text-white shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#C4B5FD]">
            Get supported playback and timer updates while FALIZ MUSIC is open.
          </p>
          <div className="mt-3 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={dismiss}
              className="min-h-[36px] rounded-full px-3 text-xs font-medium text-[#E9D5FF] hover:bg-white/10 inline-flex items-center gap-1.5"
            >
              <BellOff className="w-3.5 h-3.5" />
              Not now
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => void requestPermission()}
              className="min-h-[36px] rounded-full px-3.5 faliz-glow-btn text-xs font-semibold text-white disabled:opacity-60"
            >
              {busy ? 'Opening…' : 'Allow notifications'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
