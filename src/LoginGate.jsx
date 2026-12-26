import React, { useState, useEffect, useCallback } from 'react';

export const DEVICE_USER_KEY = 'daybook_device_username';
export const DEVICE_DISPLAY_KEY = 'daybook_device_display';
export const SESSION_TOKEN_KEY = 'daybook_session_token';

export default function LoginGate({ onAuthenticated }) {
  const [savedUsername, setSavedUsername] = useState(() => {
    try { return localStorage.getItem(DEVICE_USER_KEY) || ''; } catch { return ''; }
  });
  const [savedDisplay, setSavedDisplay] = useState(() => {
    try { return localStorage.getItem(DEVICE_DISPLAY_KEY) || ''; } catch { return ''; }
  });

  const [usernameInput, setUsernameInput] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const step = savedUsername ? 'pin' : 'username';

  const submitUsername = async e => {
    if (e) e.preventDefault();
    const clean = usernameInput.trim().toLowerCase();
    if (!clean) {
      setError('Enter your username.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/auth/check-username', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: clean }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Username not found.');
        return;
      }
      try {
        localStorage.setItem(DEVICE_USER_KEY, data.username);
        localStorage.setItem(DEVICE_DISPLAY_KEY, data.displayName || data.username);
      } catch {}
      setSavedUsername(data.username);
      setSavedDisplay(data.displayName || data.username);
      setPin('');
      setUsernameInput('');
    } catch {
      setError('Cannot reach backend server. Make sure it is running.');
    } finally {
      setBusy(false);
    }
  };

  const submitPin = useCallback(
    async candidatePin => {
      if (!savedUsername || candidatePin.length !== 4 || busy) return;
      setBusy(true);
      setError('');
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: savedUsername, pin: candidatePin }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || 'Incorrect PIN.');
          setPin('');
          return;
        }
        try {
          localStorage.setItem(SESSION_TOKEN_KEY, data.token);
          localStorage.setItem(DEVICE_DISPLAY_KEY, data.user.displayName || data.user.username);
        } catch {}
        onAuthenticated(data);
      } catch {
        setError('Cannot reach backend server. Make sure it is running.');
        setPin('');
      } finally {
        setBusy(false);
      }
    },
    [savedUsername, busy, onAuthenticated]
  );

  const appendDigit = useCallback(
    digit => {
      if (busy) return;
      setError('');
      setPin(prev => {
        if (prev.length >= 4) return prev;
        const next = prev + digit;
        if (next.length === 4) {
          setTimeout(() => submitPin(next), 60);
        }
        return next;
      });
    },
    [busy, submitPin]
  );

  const backspace = useCallback(() => {
    if (busy) return;
    setError('');
    setPin(prev => prev.slice(0, -1));
  }, [busy]);

  useEffect(() => {
    if (step !== 'pin') return;
    function onKeyDown(e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^\d$/.test(e.key)) {
        e.preventDefault();
        appendDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        backspace();
      } else if (e.key === 'Enter' && pin.length === 4) {
        e.preventDefault();
        submitPin(pin);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [step, appendDigit, backspace, pin, submitPin]);

  function handleSwitchUser() {
    try {
      localStorage.removeItem(DEVICE_USER_KEY);
      localStorage.removeItem(DEVICE_DISPLAY_KEY);
      localStorage.removeItem(SESSION_TOKEN_KEY);
    } catch {}
    setSavedUsername('');
    setSavedDisplay('');
    setPin('');
    setError('');
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-light-surface dark:bg-dark-surface px-4 py-10">
      <div className="w-full max-w-sm rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shadow-sm p-6 sm:p-8 flex flex-col gap-6 anim-enter">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-12 h-12 rounded-2xl bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-[26px]">auto_stories</span>
          </div>
          <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Daybook
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {step === 'username'
              ? 'One-time device setup — enter your username'
              : `Welcome back, ${savedDisplay || savedUsername}`}
          </p>
        </div>

        {/* Step 1: Username (one-time per device) */}
        {step === 'username' ? (
          <form onSubmit={submitUsername} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="daybook-username"
                className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                USERNAME
              </label>
              <input
                id="daybook-username"
                type="text"
                autoFocus
                autoComplete="username"
                value={usernameInput}
                onChange={e => {
                  setUsernameInput(e.target.value);
                  setError('');
                }}
                placeholder="Enter username"
                className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-4 py-3 font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
              />
            </div>

            {error && (
              <p className="font-body text-body-sm text-light-error dark:text-dark-error text-center">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full py-3 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md hover:shadow-md transition-all disabled:opacity-60"
            >
              {busy ? 'Checking...' : 'Continue'}
            </button>

            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-center">
              No public signup — accounts are created by your admin.
            </p>
          </form>
        ) : (
          /* Step 2: 4-Digit PIN */
          <div className="flex flex-col items-center gap-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
              <span className="material-symbols-outlined text-[16px] text-light-primary dark:text-dark-primary">
                person
              </span>
              <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                @{savedUsername}
              </span>
            </div>

            {/* 4 PIN Indicators */}
            <div className="flex items-center justify-center gap-3.5" aria-label="4-digit PIN">
              {[0, 1, 2, 3].map(idx => {
                const filled = idx < pin.length;
                return (
                  <div
                    key={idx}
                    className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all ${
                      filled
                        ? 'border-light-primary dark:border-dark-primary bg-light-primary/10 dark:bg-dark-primary/15'
                        : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container'
                    }`}
                  >
                    {filled && (
                      <span className="w-3 h-3 rounded-full bg-light-primary dark:bg-dark-primary" />
                    )}
                  </div>
                );
              })}
            </div>

            {error && (
              <p className="font-body text-body-sm text-light-error dark:text-dark-error text-center">
                {error}
              </p>
            )}

            {/* Numeric Keypad */}
            <div className="grid grid-cols-3 gap-2.5 w-full max-w-[240px]">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(digit => (
                <button
                  key={digit}
                  type="button"
                  disabled={busy}
                  onClick={() => appendDigit(digit)}
                  className="h-12 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant/70 font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high active:scale-95 transition-all"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                disabled={busy}
                onClick={backspace}
                aria-label="Delete digit"
                className="h-12 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant/70 flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined text-[20px]">backspace</span>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => appendDigit('0')}
                className="h-12 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/70 dark:border-dark-outline-variant/70 font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high active:scale-95 transition-all"
              >
                0
              </button>
              <button
                type="button"
                disabled={busy || pin.length !== 4}
                onClick={() => submitPin(pin)}
                aria-label="Unlock"
                className="h-12 rounded-xl bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary flex items-center justify-center hover:shadow-md active:scale-95 transition-all disabled:opacity-40"
              >
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleSwitchUser}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container font-label text-label-sm text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">swap_horiz</span>
              <span>Change account</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
