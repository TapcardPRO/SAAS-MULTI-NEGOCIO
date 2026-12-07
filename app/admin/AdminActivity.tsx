"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Activity = { id: string; type: "signup" | "payment"; title: string; description: string; date: string | null; businessId: string };
type Referred = { id: string; name: string; slug: string; billingStatus: string; paid: boolean; createdAt: string | null };
type Referral = { referrerId: string; referrerName: string; referralCode: string; total: number; paid: number; referred: Referred[] };

function dateLabel(value: string | null) {
  if (!value) return "Data não informada";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Data não informada" : date.toLocaleString("pt-BR");
}

export default function AdminActivity() {
  const [activity, setActivity] = useState<Activity[]>([]);
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [seen, setSeen] = useState<string[]>([]);

  useEffect(() => {
    try { setSeen(JSON.parse(localStorage.getItem("vellto-admin-seen-activity") || "[]")); } catch { setSeen([]); }
    let active = true;
    async function load() {
      try {
        const response = await fetch("/api/admin/activity", { cache: "no-store" });
        if (!response.ok) return;
        const data = await response.json();
        if (!active) return;
        setActivity(Array.isArray(data.activity) ? data.activity : []);
        setReferrals(Array.isArray(data.referrals) ? data.referrals : []);
        setLoaded(true);
      } catch { /* mantém a última informação carregada */ }
    }
    load();
    const timer = window.setInterval(load, 60000);
    return () => { active = false; window.clearInterval(timer); };
  }, []);

  const unread = useMemo(() => activity.filter((item) => !seen.includes(item.id)).length, [activity, seen]);
  function markRead() {
    const ids = activity.map((item) => item.id);
    setSeen(ids);
    try { localStorage.setItem("vellto-admin-seen-activity", JSON.stringify(ids)); } catch { /* armazenamento opcional */ }
  }

  return (
    <>
      <section className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-black">Atividade administrativa</h2>
          <p className="mt-1 text-sm text-zinc-500">Novos cadastros e pagamentos confirmados, atualizados automaticamente.</p>
        </div>
        <div className="relative">
          <button type="button" onClick={() => setOpen((value) => !value)} aria-label="Abrir notificações"
            className="relative flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-4 py-3 text-sm font-bold hover:border-emerald-500/40">
            <span aria-hidden="true">♧</span> Notificações
            {unread > 0 && <span className="min-w-5 rounded-full bg-emerald-400 px-1.5 py-0.5 text-xs font-black text-zinc-950">{unread > 99 ? "99+" : unread}</span>}
          </button>
          {open && <div className="absolute right-0 z-30 mt-2 w-[min(92vw,420px)] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 p-4">
              <div><p className="font-black">Notificações</p><p className="text-xs text-zinc-500">{unread} não lidas</p></div>
              <button type="button" onClick={markRead} className="text-xs font-bold text-emerald-400">Marcar como lidas</button>
            </div>
            <div className="max-h-[420px] overflow-y-auto divide-y divide-white/5">
              {!loaded && <p className="p-5 text-sm text-zinc-500">Carregando atividade...</p>}
              {loaded && activity.length === 0 && <p className="p-5 text-sm text-zinc-500">Nenhuma atividade encontrada.</p>}
              {activity.map((item) => <Link key={item.id} href={item.businessId ? `/admin/empresas/${item.businessId}` : "/admin/empresas"}
                onClick={() => { const next = [...new Set([...seen, item.id])]; setSeen(next); try { localStorage.setItem("vellto-admin-seen-activity", JSON.stringify(next)); } catch {} setOpen(false); }}
                className="block p-4 hover:bg-white/[0.04]">
                <div className="flex items-start gap-3"><span className={item.type === "payment" ? "text-emerald-400" : "text-sky-400"}>{item.type === "payment" ? "R$" : "+"}</span>
                  <div className="min-w-0 flex-1"><p className="text-sm font-bold">{item.title}</p><p className="mt-1 truncate text-sm text-zinc-300">{item.description}</p><p className="mt-1 text-xs text-zinc-500">{dateLabel(item.date)}</p></div>
                  {!seen.includes(item.id) && <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />}
                </div>
              </Link>)}
            </div>
          </div>}
        </div>
      </section>

      <section className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025]">
        <div className="border-b border-white/10 p-5"><h2 className="font-black">Ranking de indicações</h2>
          <p className="mt-1 text-xs text-zinc-500">Empresas que trouxeram novos negócios para a Vellto.</p></div>
        {referrals.length === 0 ? <p className="p-6 text-sm text-zinc-500">Ainda não há empresas indicadas registradas.</p> :
          <div className="divide-y divide-white/5">{referrals.map((referral, index) => <details key={referral.referrerId} className="group p-5">
            <summary className="flex cursor-pointer list-none flex-wrap items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-sm font-black text-emerald-400">#{index + 1}</span>
              <div className="min-w-0 flex-1"><p className="font-bold">{referral.referrerName}</p><p className="mt-1 text-xs text-zinc-500">Código: {referral.referralCode || "Ainda não gerado"}</p></div>
              <span className="text-sm font-bold">{referral.total} cadastro(s)</span>
              <span className="text-sm font-bold text-emerald-400">{referral.paid} pago(s)</span>
              <span className="text-zinc-500 transition group-open:rotate-180">⌄</span>
            </summary>
            <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-[520px] text-left text-sm"><thead className="bg-white/[0.03] text-xs text-zinc-500"><tr><th className="p-3">Empresa indicada</th><th className="p-3">Cadastro</th><th className="p-3">Situação</th><th className="p-3">Pagamento</th></tr></thead>
                <tbody className="divide-y divide-white/5">{referral.referred.map((business) => <tr key={business.id}><td className="p-3"><Link className="font-semibold text-white hover:text-emerald-400" href={`/admin/empresas/${business.id}`}>{business.name}</Link><p className="text-xs text-zinc-500">/{business.slug}</p></td><td className="p-3 text-zinc-400">{dateLabel(business.createdAt)}</td><td className="p-3">{business.billingStatus}</td><td className="p-3">{business.paid ? <span className="font-bold text-emerald-400">Confirmado</span> : <span className="text-amber-400">Pendente</span>}</td></tr>)}</tbody>
              </table>
            </div>
          </details>)}</div>}
      </section>
    </>
  );
}
