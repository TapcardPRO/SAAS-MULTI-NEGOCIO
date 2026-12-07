import VelltoPricing from "./components/VelltoPricing";
import VelltoPublicShowcase from "./components/VelltoPublicShowcase";
import { isPublicSignupAvailable } from "@/lib/vellto-public-signup-config";

const features = [
  { number: "01", title: "Agenda inteligente", text: "Organize horários, profissionais e atendimentos em uma visão simples e rápida." },
  { number: "02", title: "Gestão de clientes", text: "Centralize informações e acompanhe o histórico de cada cliente." },
  { number: "03", title: "Serviços e equipe", text: "Cadastre serviços, preços, duração e profissionais do seu negócio." },
  { number: "04", title: "Planos e mensalistas", text: "Acompanhe serviços utilizados, vencimentos e planos dos clientes." },
  { number: "05", title: "Agendamento online", text: "Compartilhe uma página personalizada para receber reservas online." },
  { number: "06", title: "Controle financeiro", text: "Visualize resultados, receitas, despesas e relatórios da operação." },
];

const steps = [
  { number: "01", title: "Configure seu negócio", text: "Cadastre serviços, profissionais, horários e personalize sua página." },
  { number: "02", title: "Compartilhe seu link", text: "Seus clientes escolhem o serviço e reservam um horário disponível." },
  { number: "03", title: "Acompanhe sua rotina", text: "Gerencie agendamentos, clientes e resultados em um só painel." },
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
  return (
    <img
      src="/vellto-logo-light.png"
      alt="Vellto — Agenda & Gestão"
      className="h-10 w-auto max-w-[176px] object-contain"
    />
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#008c6b]">{eyebrow}</p>
      <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#17231e] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-5 max-w-xl text-base leading-7 text-[#68766f] sm:text-lg">{text}</p>}
    </div>
  );
}

export default function Home() {
  const signupAvailable = isPublicSignupAvailable();

  return (
    <main className="min-h-screen overflow-x-hidden bg-white pb-20 text-[#17231e] sm:pb-0">
      <header className="sticky top-0 z-50 border-b border-[#edf1ee] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
          <a href="/" aria-label="Vellto — início"><Logo /></a>
          <nav aria-label="Navegação principal" className="hidden items-center gap-8 text-sm font-medium text-[#59675f] md:flex">
            <a className="transition hover:text-[#008c6b]" href="#recursos">Recursos</a>
            <a className="transition hover:text-[#008c6b]" href="#como-funciona">Como funciona</a>
            <a className="transition hover:text-[#008c6b]" href="#pagina-publica">Demonstração</a>
            <a className="transition hover:text-[#008c6b]" href="#planos">Planos</a>
            <a className="transition hover:text-[#008c6b]" href="#faq">Dúvidas</a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-4">
            <a href="/login" className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#425149] transition hover:bg-[#f5f8f6]">Entrar</a>
            <a href={signupAvailable ? "#planos" : "/demonstracao"} className="rounded-lg bg-[#00b887] px-4 py-2.5 text-sm font-bold text-[#073b2d] transition hover:bg-[#00a97b]">
              {signupAvailable ? "Começar agora" : "Ver demonstração"}
            </a>
          </div>
        </div>
      </header>

      <section className="border-b border-[#edf2ee] bg-[#fbfdfb] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#008c6b]">
              <span className="h-2 w-2 rounded-full bg-[#00b887]" />
              Agenda & gestão para o seu negócio
            </span>
            <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-[#17231e] sm:text-6xl lg:text-[68px]">
              Seu negócio em ordem. <span className="text-[#009b73]">Sua agenda sob controle.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#68766f] sm:text-lg">
              Organize agenda, equipe, clientes e financeiro em um só lugar. Seus clientes também podem escolher serviços e agendar online, com praticidade.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#planos" className="inline-flex min-h-13 items-center justify-center rounded-lg bg-[#00b887] px-7 py-4 text-sm font-bold text-[#073b2d] transition hover:bg-[#00a97b]">
                Conhecer os planos <span className="ml-2" aria-hidden="true">↗</span>
              </a>
              <a href="/demonstracao" className="inline-flex min-h-13 items-center justify-center rounded-lg border border-[#dce6df] bg-white px-7 py-4 text-sm font-semibold text-[#34463b] transition hover:border-[#9bcdb6]">
                Explorar demonstração
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[#718078] sm:text-sm">
              <span>✓ Acesso online</span>
              <span>✓ Funciona no celular</span>
              <span>✓ Agendamentos em um só lugar</span>
            </div>
          </div>

          <div className="rounded-2xl border border-[#e4ebe6] bg-white p-3 shadow-[0_24px_70px_-48px_rgba(16,64,43,.28)] sm:p-5">
            <div className="flex items-center justify-between border-b border-[#edf1ee] px-2 pb-4">
              <div>
                <p className="text-xs font-medium text-[#829087]">Painel Vellto</p>
                <h2 className="mt-1 text-lg font-semibold tracking-tight text-[#1d2a22]">Visão do negócio</h2>
              </div>
              <span className="rounded-md bg-[#eaf8f1] px-3 py-2 text-xs font-semibold text-[#087c5b]">Hoje</span>
            </div>
            <div className="grid grid-cols-3 gap-2 py-4 sm:gap-3">
              {[["Agendamentos", "18"], ["Confirmados", "12"], ["Profissionais", "04"]].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-[#f8faf8] p-3 sm:p-4">
                  <p className="text-[10px] leading-4 text-[#78867e] sm:text-xs">{label}</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-[#1b2a21]">{value}</p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-[#edf1ee] p-3 sm:p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-semibold text-[#26352c]">Próximos atendimentos</p>
                <span className="text-xs font-medium text-[#008c6b]">Agenda</span>
              </div>
              {[
                ["09:00", "Mariana Costa", "Corte feminino"],
                ["10:30", "Lucas Oliveira", "Corte + barba"],
                ["13:00", "Ana Souza", "Manicure"],
              ].map(([time, name, service]) => (
                <div key={time} className="flex items-center gap-3 border-t border-[#f0f3f1] py-3 first:border-0">
                  <span className="rounded-md bg-[#eff8f3] px-2 py-1 text-xs font-semibold text-[#087c5b]">{time}</span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#2c3a31] sm:text-sm">{name}</p>
                    <p className="mt-0.5 text-[11px] text-[#859188]">{service}</p>
                  </div>
                  <span className="ml-auto hidden rounded-full bg-[#edf8f1] px-2.5 py-1 text-[10px] font-semibold text-[#347d58] sm:block">Confirmado</span>
                </div>
              ))}
            </div>
            <p className="px-1 pt-3 text-center text-[10px] text-[#9aa49e]">Prévia ilustrativa da plataforma</p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#edf1ee] px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-[#647269] sm:justify-between">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#98a39b]">Feita para</span>
          <span>Barbearias</span><span>Salões de beleza</span><span>Manicures</span><span>Lash designers</span><span>Clínicas</span><span>Estúdios</span>
        </div>
      </section>

      <section id="recursos" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Recursos" title="Tudo o que sua rotina precisa. Em um só lugar." text="Menos tarefas espalhadas. Mais clareza para organizar atendimentos, clientes e resultados." />
          <div className="mt-14 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.number} className="border-t border-[#e7ede9] py-7">
                <span className="text-xs font-semibold tracking-wider text-[#00a078]">{feature.number}</span>
                <h3 className="mt-4 text-lg font-semibold text-[#24332a]">{feature.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#718078]">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="como-funciona" className="scroll-mt-24 bg-[#f8faf8] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Como funciona" title="Comece simples. Tenha mais controle." text="A Vellto acompanha o fluxo do seu negócio, da configuração ao atendimento." />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <article key={step.number} className="border-t border-[#dce6df] pt-6">
                <span className="text-3xl font-semibold tracking-tight text-[#00a078]">{step.number}</span>
                <h3 className="mt-5 text-lg font-semibold text-[#24332a]">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#718078]">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <VelltoPublicShowcase />

      <section id="planos" className="scroll-mt-24 bg-[#f8faf8] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Planos" title="Escolha o período ideal para o seu negócio." text="Compare os períodos de contratação, confira os valores totais e escolha a opção que faz sentido para você." />
          <VelltoPricing signupAvailable={signupAvailable} />
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <SectionHeading eyebrow="Dúvidas frequentes" title="Quer saber mais antes de começar?" text="Reunimos respostas para as dúvidas mais comuns sobre a plataforma." />
          <div className="divide-y divide-[#e8eeea] border-y border-[#e8eeea]">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-semibold text-[#29382f]">
                  {question}
                  <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#f1f7f3] text-lg font-normal text-[#008c6b] transition group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pt-4 text-sm leading-7 text-[#718078]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-2xl bg-[#12382c] px-7 py-10 text-white sm:px-12 sm:py-14 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7ce4bd]">Vellto Agenda & Gestão</p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">Mais organização para cuidar melhor do seu negócio.</h2>
            <p className="mt-4 text-sm leading-7 text-[#c3d8cd]">Conheça a plataforma e veja como simplificar sua rotina de atendimentos.</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href="#planos" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#00c896] px-6 py-3 text-sm font-bold text-[#073b2d] transition hover:bg-[#00b888]">Comparar planos</a>
            <a href="/demonstracao" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Testar demonstração</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#edf1ee] px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Logo />
            <p className="mt-3 max-w-sm text-xs leading-6 text-[#87938b]">Tecnologia para organizar atendimentos e profissionalizar a gestão do seu negócio.</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-[#68766f]">
            <a href="#recursos" className="hover:text-[#008c6b]">Recursos</a>
            <a href="#como-funciona" className="hover:text-[#008c6b]">Como funciona</a>
            <a href="#planos" className="hover:text-[#008c6b]">Planos</a>
            <a href="#faq" className="hover:text-[#008c6b]">Dúvidas</a>
            <a href="/login" className="hover:text-[#008c6b]">Entrar</a>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl flex-wrap justify-between gap-2 border-t border-[#edf1ee] pt-5 text-[11px] text-[#98a39b]">
          <span>© {new Date().getFullYear()} Vellto Agenda. Todos os direitos reservados.</span>
          <span>Agenda & Gestão</span>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-[#e4ebe6] bg-white/95 px-4 py-3 shadow-[0_-10px_35px_-28px_rgba(10,70,48,.3)] backdrop-blur sm:hidden">
        <a href="/demonstracao" className="flex min-h-11 flex-1 items-center justify-center rounded-lg border border-[#dce6df] px-2 text-center text-xs font-bold text-[#315344]">Testar demo</a>
        <a href="#planos" className="flex min-h-11 flex-1 items-center justify-center rounded-lg bg-[#00c896] px-2 text-center text-xs font-bold text-[#073b2d]">Ver planos ↗</a>
      </div>
    </main>
  );
}
