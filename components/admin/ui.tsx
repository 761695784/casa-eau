"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, CheckCircle2, X } from "lucide-react";

// ---------------------------------------------------------------- Notifications

type Toast = { id: number; text: string; tone: "ok" | "error" };
const ToastCtx = createContext<(text: string, tone?: Toast["tone"]) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = useCallback((text: string, tone: Toast["tone"] = "ok") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text, tone }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3600);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[90] grid gap-2" aria-live="polite">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.25 }}
              className={`pointer-events-auto flex items-center gap-3 rounded-2xl px-4 py-3 text-[0.95rem] font-semibold shadow-[0_14px_40px_rgba(1,20,8,0.25)] ${t.tone === "ok" ? "bg-foret text-ecume" : "bg-[#b3261e] text-white"}`}
            >
              {t.tone === "ok" ? <CheckCircle2 aria-hidden size={18} className="text-soleil" /> : <AlertTriangle aria-hidden size={18} />}
              {t.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastCtx.Provider>
  );
}

// ---------------------------------------------------------------- Confirmation

export function useConfirm() {
  const [state, setState] = useState<{ title: string; text: string; action: string; resolve: (v: boolean) => void } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (state && !dialog.current?.open) dialog.current?.showModal();
  }, [state]);
  const ask = (title: string, text: string, action = "Supprimer") => new Promise<boolean>((resolve) => setState({ title, text, action, resolve }));
  const close = (v: boolean) => {
    state?.resolve(v);
    dialog.current?.close();
    setState(null);
  };
  const node = (
    <dialog
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault();
        close(false);
      }}
      className="m-auto w-[min(440px,92vw)] rounded-[22px] bg-white p-0 text-foret shadow-[0_30px_80px_rgba(1,20,8,0.35)] backdrop:bg-foret-900/60"
    >
      {state && (
        <div className="p-6">
          <p className="t-title text-[1.4rem]">{state.title}</p>
          <p className="mt-2 text-foret/75">{state.text}</p>
          <div className="mt-6 flex justify-end gap-2">
            <button type="button" onClick={() => close(false)} className="adm-btn adm-btn-ghost">Annuler</button>
            <button type="button" onClick={() => close(true)} className="adm-btn bg-[#b3261e] text-white hover:bg-[#8f1e18]">{state.action}</button>
          </div>
        </div>
      )}
    </dialog>
  );
  return { ask, node };
}

// ---------------------------------------------------------------- Mise en page

export function PageHead({ title, intro, actions }: { title: string; intro?: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="t-display text-[clamp(2rem,3.4vw,3rem)] leading-[0.95]">{title}</h1>
        {intro && <p className="mt-2 max-w-[62ch] text-foret/70">{intro}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-[20px] border border-foret/10 bg-white p-5 shadow-[0_1px_0_rgba(3,36,15,0.04)] ${className}`}>{children}</div>;
}

export function Empty({ icon, title, text, action }: { icon: React.ReactNode; title: string; text: string; action?: React.ReactNode }) {
  return (
    <div className="grid place-items-center rounded-[20px] border border-dashed border-foret/20 bg-white/60 px-6 py-14 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-menthe text-casa">{icon}</span>
      <p className="t-title mt-4 text-[1.35rem]">{title}</p>
      <p className="mt-1 max-w-[46ch] text-foret/70">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Pill({ tone, children }: { tone: "green" | "sun" | "grey" | "sky"; children: React.ReactNode }) {
  const cls = { green: "bg-menthe text-casa", sun: "bg-soleil/30 text-foret", grey: "bg-foret/8 text-foret/70", sky: "bg-ciel/60 text-foret" }[tone];
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.8rem] font-semibold ${cls}`}>{children}</span>;
}

export function Field({ label, hint, children, htmlFor }: { label: string; hint?: string; children: React.ReactNode; htmlFor?: string }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-[0.92rem] font-semibold">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-[0.82rem] text-foret/60">{hint}</p>}
    </div>
  );
}

export function CloseButton({ onClick, label = "Fermer" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="grid size-9 place-items-center rounded-full hover:bg-foret/8">
      <X aria-hidden size={18} />
    </button>
  );
}

export const dateTime = (iso: string) =>
  new Date(iso).toLocaleString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
