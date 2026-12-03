"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CalendarCheck2,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  HeartHandshake,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

type DemoStage =
  | "novo"
  | "respondido"
  | "agendado"
  | "ausente"
  | "reagendado"
  | "compareceu";

const steps = [
  {
    title: "A dor que a clínica conhece",
    target: "clinic-overview",
    narration:
      "A clínica não precisa de mais uma tela para alimentar. Precisa saber que cada contato tem um responsável, um próximo passo e uma experiência coerente.",
  },
  {
    title: "A pessoa recebe cuidado",
    target: "customer-journey",
    narration:
      "A pessoa interessada recebe uma resposta clara, escolhe se quer seguir e sabe o que acontece depois. Sem pressão e sem respostas clínicas automatizadas.",
  },
  {
    title: "A jornada não termina no agendamento",
    target: "demo-contact",
    narration:
      "Vamos simular a resposta, o agendamento e o comparecimento. Se a pessoa não puder vir, o próximo passo é oferecer reagendamento com respeito.",
  },
  {
    title: "A clínica enxerga o próximo passo",
    target: "clinic-report",
    narration:
      "A equipe organiza a fila e devolve um resumo semanal com pendências e uma ação recomendada. No mês, a clínica decide o que manter ou ajustar.",
  },
  {
    title: "Escala só depois de provar",
    target: "ecosystem",
    narration:
      "Marketing, atendimento, processo, dados e tecnologia seguem a mesma promessa. Só ampliamos quando a experiência, a capacidade e o caixa sustentam.",
  },
];

const journeySteps = [
  { key: "chegada", label: "Contato recebido" },
  { key: "resposta", label: "Resposta clara" },
  { key: "agenda", label: "Próximo passo / agenda" },
  { key: "continuidade", label: "Continuidade e aprendizado" },
];

function percentage(value: number, total: number) {
  if (!total) return "0%";
  return new Intl.NumberFormat("pt-BR", {
    style: "percent",
    maximumFractionDigits: 1,
  }).format(value / total);
}

function stepComplete(stage: DemoStage, index: number) {
  if (index === 0) return true;
  if (index === 1) return stage !== "novo";
  if (index === 2) {
    return ["agendado", "ausente", "reagendado", "compareceu"].includes(stage);
  }
  return stage === "compareceu";
}

function currentStep(stage: DemoStage) {
  if (stage === "novo") return 0;
  if (stage === "respondido") return 1;
  if (stage === "agendado" || stage === "ausente" || stage === "reagendado") return 2;
  return 3;
}

function stageLabel(stage: DemoStage) {
  const labels: Record<DemoStage, string> = {
    novo: "Aguardando resposta",
    respondido: "Resposta simulada",
    agendado: "Horário reservado",
    ausente: "Não compareceu",
    reagendado: "Reagendamento oferecido",
    compareceu: "Comparecimento registrado",
  };
  return labels[stage];
}

export function ClinicExperienceDemo() {
  const [stage, setStage] = useState<DemoStage>("novo");
  const [tourIndex, setTourIndex] = useState<number | null>(null);
  const [notice, setNotice] = useState("");

  const responseCount = 23 + (stage === "novo" ? 0 : 1);
  const bookedCount =
    8 + (["agendado", "ausente", "reagendado", "compareceu"].includes(stage) ? 1 : 0);
  const attendedCount = 6 + (stage === "compareceu" ? 1 : 0);

  function resetDemo() {
    setStage("novo");
    setNotice("Demonstração reiniciada. Nenhuma mensagem ou agenda real foi alterada.");
  }

  function moveTour(index: number) {
    const nextIndex = Math.max(0, Math.min(steps.length - 1, index));
    setTourIndex(nextIndex);
    window.setTimeout(() => {
      document.getElementById(steps[nextIndex].target)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 0);
  }

  function simulateResponse() {
    setStage("respondido");
    setNotice("Resposta de demonstração registrada na tela. Nenhuma mensagem foi enviada.");
  }

  function simulateBooking() {
    setStage("agendado");
    setNotice("Agendamento fictício criado para quarta-feira, às 14h30.");
  }

  function simulateNoShow() {
    setStage("ausente");
    setNotice("Ausência fictícia registrada. O próximo passo é oferecer reagendamento.");
  }

  function simulateReschedule() {
    setStage("reagendado");
    setNotice("Opção de reagendamento demonstrada. Nenhuma agenda real foi alterada.");
  }

  function simulateAttendance() {
    setStage("compareceu");
    setNotice("Comparecimento fictício registrado. A jornada de demonstração foi concluída.");
  }

  return (
    <div className="space-y-6">
      <header id="clinic-overview" className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="eyebrow">Jornada demonstrativa · clínicas de estética</div>
          <h1 className="mt-2 max-w-[25ch] text-[34px] leading-[1.08] sm:text-[40px]">
            Da primeira mensagem ao próximo passo claro.
          </h1>
          <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-muted">
            Uma experiência de atendimento que ajuda a clínica a cuidar dos contatos sem perder
            contexto — e ajuda cada pessoa a entender o que acontece depois.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-primary" onClick={() => moveTour(0)}>
            <Sparkles className="h-4 w-4" /> Roteiro para o vídeo
          </button>
          <button type="button" className="btn" onClick={resetDemo}>
            <RotateCcw className="h-4 w-4" /> Reiniciar
          </button>
        </div>
      </header>

      <div className="flex items-start gap-3 rounded-xl border border-blue/20 bg-blue/5 px-4 py-3.5">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue" />
        <div>
          <p className="text-sm font-semibold">Modo demonstração · dados fictícios</p>
          <p className="mt-1 text-[12px] leading-relaxed text-muted">
            Os botões simulam etapas apenas nesta tela. Não enviam WhatsApp, não marcam consultas
            e não leem dados reais do CRM ou da agenda. Não insira dados de pacientes.
          </p>
        </div>
      </div>

      {tourIndex !== null && (
        <section className="card card-pad border-gold/40 bg-gold/5" aria-live="polite">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-[72ch]">
              <div className="eyebrow">Roteiro de gravação · {tourIndex + 1} de {steps.length}</div>
              <h2 className="mt-2 text-[22px]">{steps[tourIndex].title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{steps[tourIndex].narration}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => moveTour(tourIndex - 1)}
                disabled={tourIndex === 0}
                aria-label="Etapa anterior do roteiro"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              {tourIndex < steps.length - 1 ? (
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => moveTour(tourIndex + 1)}
                >
                  Próxima <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button type="button" className="btn btn-sm" onClick={() => setTourIndex(null)}>
                  Concluir
                </button>
              )}
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setTourIndex(null)}
                aria-label="Fechar roteiro"
              >
                Fechar
              </button>
            </div>
          </div>
          <div className="mt-4 flex gap-1.5" aria-hidden="true">
            {steps.map((step, index) => (
              <span
                key={step.title}
                className={`h-1.5 flex-1 rounded-full ${index <= tourIndex ? "bg-gold" : "bg-line"}`}
              />
            ))}
          </div>
        </section>
      )}

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Indicadores fictícios">
        {[
          {
            label: "Contatos recebidos",
            value: "24",
            detail: "cenário ilustrativo",
            icon: UserRound,
          },
          {
            label: "Dentro do SLA",
            value: `${percentage(responseCount, 24)}`,
            detail: `${responseCount} de 24 · meta ≥95%`,
            icon: Clock3,
          },
          {
            label: "Agendamentos",
            value: `${bookedCount}`,
            detail: `${percentage(bookedCount, 24)} dos contatos · cenário`,
            icon: CalendarCheck2,
          },
          {
            label: "Comparecimentos",
            value: `${attendedCount}/${bookedCount}`,
            detail: `${percentage(attendedCount, bookedCount)} · cenário`,
            icon: CheckCircle2,
          },
        ].map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.label} className="card card-pad">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[12px] text-muted">{metric.label}</span>
                <Icon className="h-4 w-4 text-muted/70" />
              </div>
              <div className="mt-2 font-serif text-[28px] leading-none">{metric.value}</div>
              <div className="mt-2 text-[11px] text-muted">{metric.detail}</div>
            </div>
          );
        })}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.15fr_.85fr]">
        <div id="demo-contact" className="card card-pad">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="eyebrow">Contato de demonstração</div>
              <h2 className="mt-1 text-[23px]">Pessoa interessada · perfil fictício</h2>
              <p className="mt-1 text-[12px] text-muted">
                Instagram · Hoje, 09:12 · conversa iniciada pela pessoa · sem informação clínica
              </p>
            </div>
            <span className="badge border-blue/25 bg-blue/5 text-blue">{stageLabel(stage)}</span>
          </div>

          <div className="mt-5 grid gap-2 sm:grid-cols-4">
            {journeySteps.map((step, index) => {
              const isComplete = stepComplete(stage, index);
              const isCurrent = currentStep(stage) === index;
              return (
                <div
                  key={step.key}
                  className={`rounded-lg border p-3 ${
                    isCurrent
                      ? "border-gold/60 bg-gold/10"
                      : isComplete
                        ? "border-green/20 bg-green/5"
                        : "border-line bg-shell/30"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`grid h-6 w-6 place-items-center rounded-full text-[11px] font-semibold ${
                        isComplete ? "bg-green text-white" : "bg-line text-muted"
                      }`}
                    >
                      {isComplete ? <Check className="h-3.5 w-3.5" /> : index + 1}
                    </span>
                    <span className="text-[11px] font-medium leading-snug">{step.label}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-line bg-shell/30 p-4">
            <div className="flex items-center gap-2 text-[12px] font-semibold">
              <MessageCircle className="h-4 w-4 text-blue" />
              Prévia de resposta aprovada pela clínica
            </div>
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed">
              “Olá! Obrigada por entrar em contato com a Clínica Aurora. Posso compartilhar as
              informações aprovadas e ajudar você a encontrar um horário para conversar com nossa
              equipe. Prefere manhã ou tarde? Se não quiser seguir agora, é só me avisar.”
            </p>
            <p className="mt-2 text-[11px] text-muted">
              Demonstração de linguagem acolhedora; sem aconselhamento clínico. Follow-up somente com autorização.
            </p>
          </div>

          {stage === "agendado" && (
            <div className="mt-4 flex items-start gap-2 rounded-lg border border-green/25 bg-green/5 px-3.5 py-3 text-sm">
              <CalendarCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-green" />
              <span>Horário de demonstração: quarta-feira, 14h30. Confirmação e lembrete dependem da autorização e do fluxo aprovado pela clínica.</span>
            </div>
          )}
          {stage === "ausente" && (
            <div className="mt-4 flex items-start gap-2 rounded-lg border border-gold/30 bg-gold/5 px-3.5 py-3 text-sm">
              <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>A pessoa não compareceu no cenário. O próximo contato oferece uma opção de reagendamento, sem culpa ou pressão.</span>
            </div>
          )}
          {stage === "reagendado" && (
            <div className="mt-4 flex items-start gap-2 rounded-lg border border-blue/25 bg-blue/5 px-3.5 py-3 text-sm">
              <CalendarCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
              <span>Reagendamento demonstrativo oferecido. A pessoa continua no controle do próximo passo.</span>
            </div>
          )}
          {stage === "compareceu" && (
            <div className="mt-4 flex items-start gap-2 rounded-lg border border-green/25 bg-green/5 px-3.5 py-3 text-sm">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green" />
              <span>Jornada demonstrativa concluída. A clínica pode revisar o resultado e decidir o próximo teste.</span>
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            {stage === "novo" && (
              <button type="button" className="btn btn-primary" onClick={simulateResponse}>
                <MessageCircle className="h-4 w-4" /> Simular resposta
              </button>
            )}
            {stage === "respondido" && (
              <button type="button" className="btn btn-primary" onClick={simulateBooking}>
                <CalendarCheck2 className="h-4 w-4" /> Simular agendamento
              </button>
            )}
            {stage === "agendado" && (
              <>
                <button type="button" className="btn btn-primary" onClick={simulateAttendance}>
                  <CheckCircle2 className="h-4 w-4" /> Simular comparecimento
                </button>
                <button type="button" className="btn" onClick={simulateNoShow}>
                  Simular falta
                </button>
              </>
            )}
            {stage === "ausente" && (
              <button type="button" className="btn btn-primary" onClick={simulateReschedule}>
                Oferecer reagendamento
              </button>
            )}
            {stage === "reagendado" && (
              <button type="button" className="btn btn-primary" onClick={simulateAttendance}>
                <CheckCircle2 className="h-4 w-4" /> Simular comparecimento
              </button>
            )}
            {(stage === "compareceu" || stage === "reagendado") && (
              <button type="button" className="btn" onClick={resetDemo}>
                <RotateCcw className="h-4 w-4" /> Reiniciar cenário
              </button>
            )}
          </div>
          {notice && (
            <p className="mt-3 text-[12px] text-muted" role="status" aria-live="polite">
              {notice}
            </p>
          )}
        </div>

        <div id="clinic-report" className="space-y-5">
          <div className="card card-pad">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="eyebrow">Resumo semanal · cenário fictício</div>
                <h2 className="mt-1 text-[22px]">A clínica enxerga o que fazer.</h2>
              </div>
              <HeartHandshake className="h-5 w-5 text-gold" />
            </div>
            <div className="mt-4 space-y-3">
              {[
                ["Entradas", "24 contatos · origem identificada"],
                ["Atendimento", `${responseCount}/24 dentro do SLA ilustrativo`],
                ["Agenda", `${bookedCount} horários · ${attendedCount} comparecimentos`],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-4 border-b border-line pb-2.5 text-[13px] last:border-0 last:pb-0">
                  <span className="text-muted">{label}</span>
                  <span className="text-right font-medium">{value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-lg bg-shell/50 p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                Pergunta para a revisão
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed">
                Em qual canal ou horário a espera é maior — e qual ajuste simples vamos testar?
              </p>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-muted">
              Exemplo de resumo. Em produção, usar dados reais autorizados e confirmar a
              recomendação com a clínica.
            </p>
          </div>

          <div className="card card-pad">
            <div className="eyebrow">O que a clínica percebe</div>
            <ul className="mt-3 space-y-3">
              {[
                "Um responsável e um próximo passo visível.",
                "Menos repetição e menos contatos esquecidos.",
                "Resumo semanal; revisão mensal com uma ação concreta.",
                "Aprova mensagens e mantém as decisões clínicas.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px] leading-relaxed">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="customer-journey" className="grid gap-5 lg:grid-cols-2">
        <div className="card card-pad">
          <div className="eyebrow">Para quem procura a clínica</div>
          <h2 className="mt-1 text-[22px]">Clareza, escolha e respeito.</h2>
          <div className="mt-4 space-y-3">
            {[
              ["01", "Recebe resposta", "Sabe quem respondeu e quando terá retorno."],
              ["02", "Entende as opções", "Recebe apenas informações aprovadas pela clínica."],
              ["03", "Escolhe o próximo passo", "Pode agendar, perguntar ou encerrar o contato."],
              ["04", "É acompanhada com cuidado", "Confirmação ou reagendamento sem pressão."],
            ].map(([number, title, description]) => (
              <div key={number} className="flex gap-3 rounded-lg border border-line p-3.5">
                <span className="font-serif text-lg text-gold">{number}</span>
                <div>
                  <p className="text-[13px] font-semibold">{title}</p>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-muted">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card card-pad">
          <div className="eyebrow">Para a equipe da clínica</div>
          <h2 className="mt-1 text-[22px]">Contexto sem mais uma tela.</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              ["Origem", "De onde veio o contato e qual campanha."],
              ["Responsável", "Quem responde e qual é o próximo passo."],
              ["Agenda", "Agendado, confirmado, compareceu ou precisa reagendar."],
              ["Aprendizado", "Onde perde tempo e o que testar em seguida."],
            ].map(([title, description]) => (
              <div key={title} className="rounded-lg bg-shell/50 p-3.5">
                <p className="text-[12px] font-semibold">{title}</p>
                <p className="mt-1 text-[12px] leading-relaxed text-muted">{description}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-gold/30 bg-gold/5 p-3.5 text-[12px] leading-relaxed">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            <span>Dados mínimos, acesso por função e revisão humana. Nenhum diagnóstico ou aconselhamento clínico é automatizado.</span>
          </div>
        </div>
      </section>

      <section id="ecosystem" className="card card-pad">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="eyebrow">Como o ecossistema apoia a experiência</div>
            <h2 className="mt-1 text-[22px]">Uma promessa. Processos conectados.</h2>
          </div>
          <p className="max-w-[54ch] text-[12px] leading-relaxed text-muted">
            Estes módulos já existem no app. Esta simulação não sincroniza registros entre eles;
            serve para explicar a jornada e validar o fluxo antes de integrar.
          </p>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <Link href="/marketing" className="group rounded-xl border border-line bg-shell/30 p-4 transition hover:border-ink/25">
            <div className="eyebrow">01 · Atrair</div>
            <h3 className="mt-2 text-lg">Marketing & Vendas</h3>
            <p className="mt-1 text-[12px] leading-relaxed text-muted">Origem, qualificação e pipeline comercial.</p>
            <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-medium">Abrir módulo <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" /></span>
          </Link>
          <Link href="/processes" className="group rounded-xl border border-line bg-shell/30 p-4 transition hover:border-ink/25">
            <div className="eyebrow">02 · Cuidar</div>
            <h3 className="mt-2 text-lg">Processos</h3>
            <p className="mt-1 text-[12px] leading-relaxed text-muted">Padrões de atendimento, qualidade e melhoria.</p>
            <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-medium">Abrir módulo <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" /></span>
          </Link>
          <Link href="/documentacao" className="group rounded-xl border border-line bg-shell/30 p-4 transition hover:border-ink/25">
            <div className="eyebrow">03 · Aprender</div>
            <h3 className="mt-2 text-lg">Documentação</h3>
            <p className="mt-1 text-[12px] leading-relaxed text-muted">Decisões, playbooks e aprendizados registrados.</p>
            <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-medium">Abrir módulo <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" /></span>
          </Link>
        </div>
      </section>
    </div>
  );
}
