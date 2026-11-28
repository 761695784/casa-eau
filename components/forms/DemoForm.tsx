"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, LoaderCircle, Send } from "lucide-react";
import { log, now, uid as newId, update, type InboxMessage } from "@/lib/admin/store";

export interface Field {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  options?: string[];
  autoComplete?: string;
  hint?: string;
  /** Occupe toute la largeur de la grille. */
  full?: boolean;
}

interface Props {
  fields: Field[];
  submitLabel: string;
  successTitle: string;
  /** Nom de l'action, réutilisé dans le message de confirmation. */
  successText: string;
  /** Copie locale dans la boîte de réception de l'admin de démonstration (ce navigateur uniquement). */
  inbox?: { source: InboxMessage["source"]; subject: string };
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+\d][\d\s().-]{6,}$/;

/**
 * Formulaire de démonstration : validation côté client, état de chargement simulé,
 * confirmation explicite. Aucune donnée n'est transmise : une copie reste dans ce navigateur,
 * visible dans la boîte de réception de l'admin de démonstration.
 */
export function DemoForm({ fields, submitLabel, successTitle, successText, inbox }: Props) {
  const uid = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  const validate = (data: FormData) => {
    const e: Record<string, string> = {};
    for (const f of fields) {
      const v = String(data.get(f.name) ?? "").trim();
      if (f.required && !v) e[f.name] = `Renseignez « ${f.label.toLowerCase()} ».`;
      else if (v && f.type === "email" && !EMAIL.test(v)) e[f.name] = "Saisissez une adresse e-mail valide, par exemple nom@domaine.sn.";
      else if (v && f.type === "tel" && !PHONE.test(v)) e[f.name] = "Saisissez un numéro valide, par exemple +221 77 000 00 00.";
    }
    return e;
  };

  const onSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const e = validate(new FormData(form));
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setState("sending");
    // Démonstration : aucun envoi réseau. Copie locale pour l'admin de démonstration.
    if (inbox) {
      const data = new FormData(form);
      const message: InboxMessage = {
        id: newId(),
        source: inbox.source,
        subject: inbox.subject,
        fields: fields.map((f) => ({ label: f.label, value: String(data.get(f.name) ?? "").trim() })).filter((f) => f.value),
        receivedAt: now(),
        read: false,
        archived: false,
      };
      try {
        update((st) => log({ ...st, messages: [message, ...st.messages].slice(0, 100) }, `Nouveau message : ${inbox.subject}`));
      } catch {}
    }
    window.setTimeout(() => {
      form.reset();
      setState("done");
    }, 1200);
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {state === "done" ? (
          <motion.div
            key="done"
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-[26px] bg-menthe p-8"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-casa text-ecume">
              <Check aria-hidden size={24} />
            </span>
            <p className="t-title mt-5 text-[1.8rem]">{successTitle}</p>
            <p className="mt-3 max-w-[48ch] text-foret/85">{successText}</p>
            <p className="t-small mt-4 text-foret/70">
              {inbox
                ? "Démonstration : rien n'a été transmis. Une copie reste dans ce navigateur, visible dans l'admin de démonstration."
                : "Démonstration : aucune donnée n'a été transmise ni enregistrée."}
            </p>
            <button type="button" onClick={() => setState("idle")} className="link-stroke mt-6">
              Remplir à nouveau
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-5 sm:grid-cols-2"
          >
            {fields.map((f) => {
              const id = `${uid}-${f.name}`;
              const err = errors[f.name];
              const common = {
                id,
                name: f.name,
                required: f.required,
                autoComplete: f.autoComplete,
                "aria-invalid": err ? true : undefined,
                "aria-describedby": err ? `${id}-err` : f.hint ? `${id}-hint` : undefined,
                className: `w-full rounded-[14px] border-[1.5px] bg-white/70 px-4 py-3 text-foret outline-none transition-colors focus:border-casa ${err ? "border-[#b3261e]" : "border-foret/20"}`,
              };
              return (
                <div key={f.name} className={f.full || f.type === "textarea" ? "sm:col-span-2" : ""}>
                  <label htmlFor={id} className="mb-2 block font-semibold">
                    {f.label}
                    {f.required && <span className="text-casa"> *</span>}
                  </label>
                  {f.type === "textarea" ? (
                    <textarea {...common} rows={5} />
                  ) : f.type === "select" ? (
                    <select {...common} defaultValue="">
                      <option value="" disabled>Choisir…</option>
                      {f.options?.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input {...common} type={f.type ?? "text"} inputMode={f.type === "tel" ? "tel" : undefined} />
                  )}
                  {f.hint && !err && <p id={`${id}-hint`} className="t-small mt-1.5 text-foret/75">{f.hint}</p>}
                  {err && <p id={`${id}-err`} className="t-small mt-1.5 text-[#b3261e]">{err}</p>}
                </div>
              );
            })}
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" className="btn btn-primary" disabled={state === "sending"}>
                {state === "sending" ? <LoaderCircle aria-hidden size={18} className="animate-spin" /> : <Send aria-hidden size={18} />}
                {state === "sending" ? "Envoi en cours…" : submitLabel}
              </button>
              <p className="t-small text-foret/75">Formulaire de démonstration : rien n&apos;est envoyé à la SODECA.</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
