"use client";

import VelltoPricing from "./components/VelltoPricing";
import VelltoPublicShowcase from "./components/VelltoPublicShowcase";
import { isPublicSignupAvailable } from "@/lib/vellto-public-signup-config";

const featureCards = [
  { icon: "▦", title: "Agenda organizada", text: "Visualize os horários do dia, acompanhe confirmações e saiba o que vem a seguir.", tag: "ROTINA" },
  { icon: "↗", title: "Agendamento online", text: "Compartilhe seu link e deixe o cliente escolher serviço, profissional e horário.", tag: "MAIS PRATICIDADE" },
  { icon: "◉", title: "Cadastro de clientes", text: "Tenha os dados e o histórico de atendimentos sempre à mão.", tag: "RELACIONAMENTO" },
  { icon: "♙", title: "Equipe e serviços", text: "Organize profissionais, horários, serviços, preços e duração dos atendimentos.", tag: "GESTÃO" },
  { icon: "▤", title: "Mensalistas e planos", text: "Acompanhe os planos dos clientes, utilizações e vencimentos.", tag: "RECORRÊNCIA" },
  { icon: "R$", title: "Financeiro e relatórios", text: "Tenha uma visão mais clara das receitas, despesas e resultados do negócio.", tag: "CONTROLE" },
];

const faqs = [
  ["A Vellto funciona pelo celular?", "Sim. Você acessa pelo navegador no celular, tablet ou computador."],
  ["Meus clientes conseguem agendar sozinhos?", "Sim. Sua página pública permite escolher serviço, profissional, data e horário disponível."],
  ["Posso cadastrar vários profissionais?", "Sim. A quantidade de profissionais depende dos limites do plano contratado."],
  ["Consigo acompanhar clientes mensalistas?", "Sim. Você acompanha os planos, as utilizações e o histórico de atendimentos."],
  ["Preciso instalar algum programa?", "Não. A Vellto funciona online, diretamente pelo navegador."],
  ["Posso testar como é o site do meu negócio?", "Sim. Na demonstração você pode conhecer modelos de barbearia, salão de beleza e manicure, e simular um agendamento sem criar reserva real."],
  ["A renovação é automática?", "Não. Após o período contratado, a renovação é feita manualmente, conforme as condições do checkout."],
];

function Logo() {
  return <img src="/vellto-logo-light.png" alt="Vellto — Agenda & Gestão" className="h-10 w-auto max-w-[176px] object-contain" />;
}

function ButtonLink({ href, children, secondary = false }: { href: string; children: React.ReactNode; secondary?: boolean }) {
  return <a href={href} className={secondary ? "inline-flex min-h-12 items-center justify-center rounded-xl border border-[#d7e5dc] bg-white px-6 py-3 text-sm font-bold text-[#29483a] transition hover:border-[#00b887] hover:bg-[#f6fcf8]" : "inline-flex min-h-12 items-center justify-center rounded-xl bg-[#00c896] px-6 py-3 text-sm font-extrabold text-[#063b2c] shadow-lg shadow-[#00a879]/15 transition hover:-translate-y-0.5 hover:bg-[#00b888]"}>{children}</a>;
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <div className="mx-auto max-w-3xl text-center"><p className="text-xs font-black uppercase tracking-[.18em] text-[#009a73]">{eyebrow}</p><h2 className="mt-4 text-balance text-3xl font-black leading-tight tracking-[-.045em] text-[#17271e] sm:text-4xl lg:text-5xl">{title}</h2><p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#65756b] sm:text-lg">{text}</p></div>;
}

export default function Home() {
  const signupAvailable = isPublicSignupAvailable();
  const primaryHref = signupAvailable ? "#planos" : "/demonstracao";
  const primaryLabel = signupAvailable ? "Quero conhecer os planos" : "Testar a demonstração";

  return (
    <main className="min-h-screen overflow-x-hidden bg-white pb-20 text-[#17271e] sm:pb-0">
      <header className="sticky top-0 z-50 border-b border-[#e9f0eb] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="/" aria-label="Vellto — início"><Logo /></a>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-[#526359] lg:flex" aria-label="Navegação principal">
            <a href="#recursos" className="hover:text-[#008d68]">Funcionalidades</a><a href="#pagina-publica" className="hover:text-[#008d68]">Veja por dentro</a><a href="#planos" className="hover:text-[#008d68]">Planos</a><a href="#faq" className="hover:text-[#008d68]">Dúvidas</a>
          </nav>
          <div className="flex items-center gap-2"><a href="/login" className="rounded-lg px-3 py-2.5 text-sm font-bold text-[#42564a] hover:bg-[#f3f8f4]">Entrar</a><a href={primaryHref} className="rounded-xl bg-[#00c896] px-4 py-3 text-xs font-black text-[#063b2c] transition hover:bg-[#00b888] sm:text-sm">{signupAvailable ? "Começar agora" : "Ver demonstração"}</a></div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#f2faf5] px-5 py-16 sm:px-8 sm:py-24">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#c9f2dd]/60 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[.92fr_1.08fr] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cde9d9] bg-white px-4 py-2 text-xs font-extrabold text-[#087b5b]"><span className="h-2 w-2 rounded-full bg-[#00b887]" /> SISTEMA DE AGENDA E GESTÃO</span>
            <h1 className="mt-6 max-w-2xl text-balance text-4xl font-black leading-[1.04] tracking-[-.06em] text-[#14271d] sm:text-6xl lg:text-[64px]">Chega de perder tempo com a agenda. <span className="text-[#009b73]">Faça seu negócio crescer com a Vellto.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#5d7064] sm:text-lg">Agendamentos, clientes, equipe e financeiro em um só lugar. Mais organização para você atender melhor e ter controle da sua operação.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><ButtonLink href={primaryHref}>{primaryLabel} <span className="ml-2">↗</span></ButtonLink><ButtonLink href="/demonstracao" secondary>Ver o sistema funcionando</ButtonLink></div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-[#567264]"><span>✓ Acesso pelo celular</span><span>✓ Página de agendamento online</span><span>✓ Gestão centralizada</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-[650px]">
            <div className="absolute -inset-3 rounded-[30px] bg-gradient-to-br from-[#bcebd2] to-[#e8f8ee] blur-xl" />
            <div className="relative rounded-[26px] border border-[#dcebe1] bg-white p-3 shadow-[0_28px_80px_-35px_rgba(12,73,47,.32)] sm:p-5">
              <div className="flex items-center justify-between border-b border-[#edf2ee] px-2 pb-4"><div><p className="text-[11px] font-bold uppercase tracking-wider text-[#819187]">Painel de gestão</p><h2 className="mt-1 text-lg font-black text-[#20372a]">Resumo do dia</h2></div><span className="rounded-lg bg-[#e9f8ef] px-3 py-2 text-xs font-extrabold text-[#087b59]">Hoje</span></div>
              <div className="grid grid-cols-3 gap-2 py-4 sm:gap-3">{[["Agendamentos","18","+12%"],["Confirmados","12","Hoje"],["Equipe","04","Ativos"]].map(([label,value,detail])=><div key={label} className="rounded-2xl border border-[#edf2ee] bg-[#fbfdfb] p-3 sm:p-4"><p className="text-[10px] font-semibold text-[#829087] sm:text-xs">{label}</p><p className="mt-2 text-2xl font-black text-[#1b3023]">{value}</p><p className="mt-1 text-[10px] font-bold text-[#0a9a70]">{detail}</p></div>)}</div>
              <div className="grid gap-3 sm:grid-cols-[1.15fr_.85fr]">
                <div className="rounded-2xl border border-[#eaf0ec] p-3 sm:p-4"><div className="mb-3 flex items-center justify-between"><h3 className="text-sm font-black text-[#2b4033]">Próximos horários</h3><span className="text-[10px] font-bold text-[#07936c]">VER AGENDA ↗</span></div>{[["09:00","Mariana Costa","Corte feminino"],["10:30","Lucas Oliveira","Corte + barba"],["13:00","Ana Souza","Manicure"],["14:30","Julia Martins","Design de sobrancelha"]].map(([time,name,service])=><div key={time} className="flex items-center gap-2 border-t border-[#f0f3f1] py-3 first:border-0"><span className="rounded-lg bg-[#eaf8f0] px-2 py-1.5 text-[10px] font-black text-[#087b59]">{time}</span><div className="min-w-0"><p className="truncate text-xs font-bold text-[#2b4033]">{name}</p><p className="text-[10px] text-[#839087]">{service}</p></div><span className="ml-auto rounded-full bg-[#eff9f2] px-2 py-1 text-[9px] font-bold text-[#39805a]">OK</span></div>)}</div>
                <div className="rounded-2xl border border-[#eaf0ec] bg-[#f8fcf9] p-3 sm:p-4"><h3 className="text-sm font-black text-[#2b4033]">Visão financeira</h3><p className="mt-5 text-[10px] font-semibold text-[#829087]">Receita registrada</p><p className="mt-1 text-2xl font-black tracking-tight text-[#183c2a]">R$ 2.480</p><div className="mt-5 flex h-20 items-end gap-1.5">{[32,48,38,65,52,78,58,92,68,82,100,74].map((h,i)=><span key={i} style={{height:`${h}%`}} className="flex-1 rounded-t bg-[#65c99e]" />)}</div><p className="mt-3 text-[10px] text-[#839087]">Exemplo ilustrativo de indicadores</p></div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-[#123b2d] px-4 py-3 text-white"><div><p className="text-[10px] font-semibold text-[#b8d8c6]">Sua gestão em um só lugar</p><p className="mt-0.5 text-xs font-black">Agenda • Clientes • Financeiro</p></div><span className="text-xl text-[#65e0b4]">✓</span></div>
              <p className="pt-3 text-center text-[10px] text-[#9aa79e]">Prévia ilustrativa da plataforma Vellto</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#eaf0ec] bg-white px-5 py-7 sm:px-8"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-9 gap-y-3 text-sm font-bold text-[#52675a] sm:justify-between"><span className="text-[10px] font-black uppercase tracking-[.16em] text-[#95a299]">Ideal para</span><span>Barbearias</span><span>Salões de beleza</span><span>Manicures</span><span>Lash designers</span><span>Estúdios</span></div></section>

      <section id="recursos" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"><div className="mx-auto max-w-7xl"><SectionTitle eyebrow="Tudo que você precisa" title="Menos trabalho manual. Mais tempo para atender e vender." text="Conheça as ferramentas que ajudam a organizar o dia a dia e profissionalizar a gestão do seu espaço."/><div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{featureCards.map((card,i)=><article key={card.title} className="group rounded-[22px] border border-[#e4eee7] bg-white p-6 shadow-[0_10px_35px_-28px_rgba(17,67,42,.3)] transition hover:-translate-y-1 hover:border-[#9bd9ba] hover:shadow-lg"><div className="flex items-start justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf8f0] text-xl font-black text-[#008f69]">{card.icon}</span><span className="rounded-full bg-[#f3f8f4] px-3 py-1.5 text-[9px] font-black tracking-wider text-[#729080]">{card.tag}</span></div><h3 className="mt-6 text-lg font-black text-[#20372a]">{card.title}</h3><p className="mt-2 min-h-[72px] text-sm leading-7 text-[#718078]">{card.text}</p><div className="mt-5 border-t border-[#edf2ee] pt-4 text-xs font-extrabold text-[#008f69]">Conheça esse recurso <span className="ml-1">↗</span></div></article>)}</div><div className="mt-10 text-center"><ButtonLink href="/demonstracao">Ver os recursos na demonstração ↗</ButtonLink></div></div></section>

      <section className="bg-[#f2faf5] px-5 py-20 sm:px-8 sm:py-24"><div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-black uppercase tracking-[.18em] text-[#008f69]">Uma rotina mais leve</p><h2 className="mt-4 text-balance text-3xl font-black leading-tight tracking-[-.045em] text-[#17271e] sm:text-4xl">Você cuida dos clientes. A Vellto ajuda a cuidar da organização.</h2><p className="mt-5 text-base leading-8 text-[#65756b]">Pare de depender de anotações espalhadas e conversas para controlar a agenda. Centralize as informações importantes para acompanhar seu negócio com mais clareza.</p><div className="mt-7"><ButtonLink href="/demonstracao">Experimentar a Vellto ↗</ButtonLink></div></div><div className="grid gap-4 sm:grid-cols-2"><div className="rounded-2xl border border-[#deebe2] bg-white p-6"><span className="text-2xl">▦</span><h3 className="mt-4 font-black text-[#21372a]">Agenda em ordem</h3><p className="mt-2 text-sm leading-6 text-[#718078]">Visualize os atendimentos e acompanhe os horários da equipe.</p></div><div className="rounded-2xl border border-[#deebe2] bg-white p-6"><span className="text-2xl">♙</span><h3 className="mt-4 font-black text-[#21372a]">Clientes organizados</h3><p className="mt-2 text-sm leading-6 text-[#718078]">Consulte cadastros e histórico sem procurar em várias conversas.</p></div><div className="rounded-2xl border border-[#deebe2] bg-white p-6"><span className="text-2xl">↗</span><h3 className="mt-4 font-black text-[#21372a]">Mais autonomia</h3><p className="mt-2 text-sm leading-6 text-[#718078]">Receba agendamentos online pela página do seu negócio.</p></div><div className="rounded-2xl border border-[#deebe2] bg-white p-6"><span className="text-2xl">R$</span><h3 className="mt-4 font-black text-[#21372a]">Visão do negócio</h3><p className="mt-2 text-sm leading-6 text-[#718078]">Acompanhe receitas, despesas e relatórios da operação.</p></div></div></div></section>

      <VelltoPublicShowcase />

      <section id="planos" className="scroll-mt-24 bg-[#f8fbf8] px-5 py-20 sm:px-8 sm:py-24"><div className="mx-auto max-w-7xl"><SectionTitle eyebrow="Planos e contratação" title="Escolha seu plano e dê o próximo passo." text="Compare os períodos, veja os valores totais e escolha a opção que combina com o momento do seu negócio."/><VelltoPricing signupAvailable={signupAvailable}/></div></section>

      <section id="faq" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-black uppercase tracking-[.18em] text-[#009a73]">Dúvidas frequentes</p><h2 className="mt-4 text-3xl font-black tracking-tight text-[#17271e] sm:text-4xl">Ainda tem alguma dúvida?</h2><p className="mt-5 text-base leading-7 text-[#65756b]">Veja as respostas ou conheça a plataforma na demonstração.</p><div className="mt-7"><ButtonLink href="/demonstracao">Acessar demonstração ↗</ButtonLink></div></div><div className="divide-y divide-[#e8eeea] border-y border-[#e8eeea]">{faqs.map(([question,answer])=><details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-bold text-[#29382f]">{question}<span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#f1f7f3] text-lg font-normal text-[#008c6b] transition group-open:rotate-45">+</span></summary><p className="max-w-2xl pt-4 text-sm leading-7 text-[#718078]">{answer}</p></details>)}</div></div></section>

      <section className="px-5 pb-20 sm:px-8 sm:pb-24"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[28px] bg-[#123b2d] px-7 py-10 text-white sm:px-12 sm:py-14 lg:flex-row lg:items-center"><div className="max-w-2xl"><p className="text-xs font-black uppercase tracking-[.18em] text-[#75e5ba]">Seu próximo passo começa aqui</p><h2 className="mt-4 text-balance text-3xl font-black tracking-tight sm:text-4xl">Transforme a organização do seu negócio com a Vellto.</h2><p className="mt-4 text-sm leading-7 text-[#c3d8cd]">Veja a plataforma funcionando e descubra como ela pode fazer parte da sua rotina.</p></div><div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"><ButtonLink href={primaryHref}>{primaryLabel} ↗</ButtonLink><ButtonLink href="/demonstracao" secondary>Ver demonstração</ButtonLink></div></div></section>

      <footer className="border-t border-[#edf1ee] px-5 py-10 sm:px-8"><div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between"><div><Logo/><p className="mt-3 max-w-sm text-xs leading-6 text-[#87938b]">Tecnologia para organizar atendimentos e profissionalizar a gestão do seu negócio.</p></div><div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-bold text-[#68766f]"><a href="#recursos">Funcionalidades</a><a href="#pagina-publica">Demonstração</a><a href="#planos">Planos</a><a href="#faq">Dúvidas</a><a href="/login">Entrar</a></div></div><div className="mx-auto mt-8 flex max-w-7xl flex-wrap justify-between gap-2 border-t border-[#edf1ee] pt-5 text-[11px] text-[#98a39b]"><span>© {new Date().getFullYear()} Vellto Agenda. Todos os direitos reservados.</span><span>Agenda & Gestão</span></div></footer>
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-[#e4ebe6] bg-white/95 px-4 py-3 shadow-[0_-10px_35px_-28px_rgba(10,70,48,.3)] backdrop-blur sm:hidden"><a href="/demonstracao" className="flex min-h-11 flex-1 items-center justify-center rounded-lg border border-[#dce6df] px-2 text-center text-xs font-bold text-[#315344]">Ver demo</a><a href={primaryHref} className="flex min-h-11 flex-1 items-center justify-center rounded-lg bg-[#00c896] px-2 text-center text-xs font-black text-[#073b2d]">{signupAvailable ? "Ver planos ↗" : "Começar ↗"}</a></div>
    </main>
  );
}
