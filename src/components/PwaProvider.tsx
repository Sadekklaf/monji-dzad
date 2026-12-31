"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

interface PwaContextValue {
  canInstall: boolean;
  installed: boolean;
  offline: boolean;
  promptDismissed: boolean;
  install: () => Promise<void>;
  dismissPrompt: () => void;
}

const PwaContext = createContext<PwaContextValue>({
  canInstall: false,
  installed: false,
  offline: false,
  promptDismissed: true,
  install: async () => {},
  dismissPrompt: () => {},
});

const DISMISS_KEY = "monji_pwa_install_dismissed_until";
const DISMISS_DAYS = 7;
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function usePwa() {
  return useContext(PwaContext);
}

/* ---------- tiny external stores (no setState-in-effect) ---------- */

function subscribeOnline(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}
const getOnline = () => window.navigator.onLine;
const getOnlineServer = () => true;

const standaloneQuery = "(display-mode: standalone)";

function subscribeInstalled(onChange: () => void) {
  const mql = window.matchMedia(standaloneQuery);
  mql.addEventListener("change", onChange);
  window.addEventListener("appinstalled", onChange);
  return () => {
    mql.removeEventListener("change", onChange);
    window.removeEventListener("appinstalled", onChange);
  };
}
function getInstalled() {
  return (
    window.matchMedia(standaloneQuery).matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}
const getInstalledServer = () => false;

const dismissListeners = new Set<() => void>();

function subscribeDismissed(onChange: () => void) {
  dismissListeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    dismissListeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}
function isPromptDismissed(): boolean {
  try {
    const until = Number(window.localStorage.getItem(DISMISS_KEY) ?? "0");
    return until > 0 && Date.now() < until;
  } catch {
    return false;
  }
}
const isPromptDismissedServer = () => false;

function writeDismissedUntil(value: string) {
  try {
    window.localStorage.setItem(DISMISS_KEY, value);
  } catch {
    /* ignore */
  }
  dismissListeners.forEach((listener) => listener());
}

/* ----------------------------- provider ----------------------------- */

export function PwaProvider({ children }: { children: React.ReactNode }) {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);

  const online = useSyncExternalStore(subscribeOnline, getOnline, getOnlineServer);
  const installed = useSyncExternalStore(
    subscribeInstalled,
    getInstalled,
    getInstalledServer,
  );
  const promptDismissed = useSyncExternalStore(
    subscribeDismissed,
    isPromptDismissed,
    isPromptDismissedServer,
  );

  const offline = !online;

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    const register = () => {
      navigator.serviceWorker
        .register(`${BASE}/sw.js`, { scope: `${BASE}/` })
        .then((reg) => {
          reg.addEventListener("updatefound", () => {
            const sw = reg.installing;
            if (!sw) return;
            sw.addEventListener("statechange", () => {
              if (sw.state === "installed" && navigator.serviceWorker.controller) {
                sw.postMessage("SKIP_WAITING");
              }
            });
          });
        })
        .catch(() => {
          /* progressive enhancement */
        });
    };

    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
    return () => window.removeEventListener("load", register);
  }, []);

  useEffect(() => {
    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setDeferredPrompt(null);
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = useCallback(async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  }, [deferredPrompt]);

  const dismissPrompt = useCallback(() => {
    writeDismissedUntil(String(Date.now() + DISMISS_DAYS * 24 * 60 * 60 * 1000));
  }, []);

  const value = useMemo<PwaContextValue>(
    () => ({
      canInstall: !!deferredPrompt && !installed,
      installed,
      offline,
      promptDismissed,
      install,
      dismissPrompt,
    }),
    [deferredPrompt, installed, offline, promptDismissed, install, dismissPrompt],
  );

  return (
    <PwaContext.Provider value={value}>
      {children}
      <InstallBanner />
      <OfflineBanner />
    </PwaContext.Provider>
  );
}

function InstallBanner() {
  const { canInstall, promptDismissed, install, dismissPrompt } = usePwa();
  if (!canInstall || promptDismissed) return null;

  return (
    <div
      dir="rtl"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-orange-100 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] backdrop-blur"
    >
      <div className="mx-auto flex max-w-2xl items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand text-xl text-white">
          🛵
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-extrabold text-stone-900">
            ثبّت «مونجي ديزاد» على هاتفك
          </p>
          <p className="text-xs text-stone-500">
            افتح التطبيق مباشرة بلا متصفح و اطلب حتى بلا إنترنت.
          </p>
        </div>
        <button
          type="button"
          onClick={install}
          className="shrink-0 rounded-full bg-brand px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-dark"
        >
          ثبّت التطبيق
        </button>
        <button
          type="button"
          onClick={dismissPrompt}
          aria-label="لاحقًا"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-stone-400 transition hover:bg-stone-100"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

function OfflineBanner() {
  const { offline } = usePwa();
  if (!offline) return null;
  return (
    <div
      dir="rtl"
      role="status"
      className="fixed inset-x-0 top-0 z-50 bg-stone-900 px-4 py-2 text-center text-xs font-bold text-white"
    >
      📴 راك بلا إنترنت — التطبيق يخدم بالقائمة المحفوظة، و طلباتك تتحفظ محليًا.
    </div>
  );
}
