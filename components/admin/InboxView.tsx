"use client";

import Link from "next/link";
import { useState } from "react";
import { Archive, ArchiveRestore, Inbox, Mail, MailOpen, Trash2 } from "lucide-react";
import { log, update, useAdminState, type InboxMessage } from "@/lib/admin/store";
import { Card, Empty, PageHead, Pill, dateTime, useConfirm, useToast } from "./ui";

const sourceLabel: Record<InboxMessage["source"], string> = { contact: "Contact", distributeur: "Distribution", candidature: "Candidature" };
const sourceTone: Record<InboxMessage["source"], "green" | "sun" | "sky"> = { contact: "green", distributeur: "sun", candidature: "sky" };

/** Messages envoyés depuis les formulaires du site (copie locale de démonstration). */
export function InboxView() {
  const s = useAdminState();
  const toast = useToast();
  const { ask, node } = useConfirm();
  const [box, setBox] = useState<"inbox" | "unread" | "archived">("inbox");
  const [openId, setOpenId] = useState<string | null>(null);

  const list = s.messages.filter((m) => (box === "archived" ? m.archived : !m.archived && (box === "inbox" || !m.read)));
  const current = s.messages.find((m) => m.id === openId) ?? null;
  const patch = (id: string, p: Partial<InboxMessage>) => update((st) => ({ ...st, messages: st.messages.map((m) => (m.id === id ? { ...m, ...p } : m)) }));
  const email = current?.fields.find((f) => /mail/i.test(f.label))?.value;

  return (
    <div className="grid gap-6">
      {node}
      <PageHead title="Messages" intro="Les demandes envoyées depuis les formulaires du site (contact, distribution, candidature) arrivent ici. Démonstration : elles ne quittent pas ce navigateur." />

      {s.messages.length === 0 ? (
        <Empty
          icon={<Inbox aria-hidden size={24} />}
          title="Boîte de réception vide"
          text="Remplissez le formulaire de contact du site : votre message apparaîtra ici quelques secondes plus tard."
          action={
            <Link href="/contact" target="_blank" className="adm-btn adm-btn-primary">
              Ouvrir le formulaire de contact
            </Link>
          }
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
          <div className="grid content-start gap-3">
            <div role="group" aria-label="Dossiers" className="flex gap-1 rounded-2xl bg-white p-1 shadow-[inset_0_0_0_1px_rgba(3,36,15,0.08)]">
              {(
                [
                  ["inbox", "Réception", s.messages.filter((m) => !m.archived).length],
                  ["unread", "Non lus", s.messages.filter((m) => !m.archived && !m.read).length],
                  ["archived", "Archivés", s.messages.filter((m) => m.archived).length],
                ] as const
              ).map(([k, label, n]) => (
                <button key={k} type="button" aria-pressed={box === k} onClick={() => setBox(k)} className={`min-h-9 flex-1 rounded-xl px-2 text-[0.88rem] font-semibold ${box === k ? "bg-foret text-ecume" : "text-foret/75 hover:bg-foret/5"}`}>
                  {label} <span className="opacity-60">{n}</span>
                </button>
              ))}
            </div>
            <ul className="overflow-hidden rounded-[20px] border border-foret/10 bg-white">
              {list.length === 0 && <li className="p-6 text-center text-foret/60">Aucun message ici.</li>}
              {list.map((m) => {
                const who = m.fields[0]?.value ?? "Sans nom";
                const preview = m.fields.find((f) => /message|activit|motivation/i.test(f.label))?.value ?? m.fields.map((f) => f.value).join(" · ");
                return (
                  <li key={m.id} className="border-b border-foret/8 last:border-0">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenId(m.id);
                        if (!m.read) patch(m.id, { read: true });
                      }}
                      className={`block w-full px-4 py-3 text-left transition-colors ${openId === m.id ? "bg-menthe" : "hover:bg-foret/[0.03]"}`}
                    >
                      <span className="flex items-center gap-2">
                        {!m.read && <span aria-label="Non lu" className="size-2 rounded-full bg-casa" />}
                        <span className={`flex-1 truncate ${m.read ? "" : "font-bold"}`}>{who}</span>
                        <span className="text-[0.78rem] text-foret/55">{dateTime(m.receivedAt)}</span>
                      </span>
                      <span className="mt-1 flex items-center gap-2">
                        <Pill tone={sourceTone[m.source]}>{sourceLabel[m.source]}</Pill>
                        <span className="truncate text-[0.88rem] text-foret/65">{preview}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <Card className="min-h-[360px]">
            {!current ? (
              <div className="grid h-full place-items-center text-center text-foret/55">
                <span>
                  <MailOpen aria-hidden size={28} className="mx-auto mb-2" />
                  Sélectionnez un message
                </span>
              </div>
            ) : (
              <div className="grid gap-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <Pill tone={sourceTone[current.source]}>{sourceLabel[current.source]}</Pill>
                    <h2 className="t-title mt-2 text-[1.5rem]">{current.subject}</h2>
                    <p className="text-[0.88rem] text-foret/60">Reçu le {new Date(current.receivedAt).toLocaleString("fr-FR")}</p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <button type="button" onClick={() => patch(current.id, { read: !current.read })} className="adm-btn adm-btn-ghost !min-h-9 !px-3" title={current.read ? "Marquer comme non lu" : "Marquer comme lu"}>
                      {current.read ? <Mail aria-hidden size={16} /> : <MailOpen aria-hidden size={16} />}
                      <span className="hidden sm:inline">{current.read ? "Non lu" : "Lu"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        patch(current.id, { archived: !current.archived });
                        toast(current.archived ? "Message remis en réception" : "Message archivé");
                        setOpenId(null);
                      }}
                      className="adm-btn adm-btn-ghost !min-h-9 !px-3"
                    >
                      {current.archived ? <ArchiveRestore aria-hidden size={16} /> : <Archive aria-hidden size={16} />}
                      <span className="hidden sm:inline">{current.archived ? "Désarchiver" : "Archiver"}</span>
                    </button>
                    {s.session?.role === "admin" && (
                      <button
                        type="button"
                        onClick={async () => {
                          if (!(await ask("Supprimer ce message ?", "Il sera effacé définitivement de cette démonstration."))) return;
                          update((st) => log({ ...st, messages: st.messages.filter((m) => m.id !== current.id) }, `Message supprimé : ${current.subject}`));
                          setOpenId(null);
                          toast("Message supprimé");
                        }}
                        className="adm-btn adm-btn-ghost !min-h-9 !px-3 text-[#b3261e]"
                      >
                        <Trash2 aria-hidden size={16} />
                      </button>
                    )}
                  </div>
                </div>
                <dl className="grid gap-3 sm:grid-cols-2">
                  {current.fields.map((f) => (
                    <div key={f.label} className={f.value.length > 60 ? "sm:col-span-2" : ""}>
                      <dt className="text-[0.82rem] text-foret/55">{f.label}</dt>
                      <dd className="mt-0.5 whitespace-pre-wrap rounded-xl bg-[#f6faf7] px-3 py-2">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                {email && (
                  <a href={`mailto:${email}?subject=${encodeURIComponent(`Re : ${current.subject}`)}`} className="adm-btn adm-btn-primary w-fit">
                    <Mail aria-hidden size={17} /> Répondre par e-mail
                  </a>
                )}
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
