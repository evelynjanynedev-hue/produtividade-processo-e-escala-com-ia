"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CalendarCheck2,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  HeartHandshake,
  Megaphone,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Share2,
  Sparkles,
  TrendingUp,
  UserRound,
  Users,
} from "lucide-react";

type DemoStage =
  | "novo"
  | "respondido"
  | "qualificado"
  | "agendado"
  | "ausente"
  | "reagendado"
  | "avaliacao_realizada"
  | "opcoes_apresentadas"
  | "cliente_seguiu"
  | "encerrado"
  | "pos_atendimento"
  | "indicacao";

const steps = [
  {
    title: "Atrair com origem conhecida",
    target: "clinic-acquisition",
    narration:
      "Conteúdo, mídia, site, parceiros e indicações levam a uma conversa. Marcamos a origem e medimos contatos qualificados, não curtidas isoladas.",
  },
  {
    title: "Responder e qualificar sem invadir",
    target: "demo-contact",
    narration:
      "Respondemos com clareza e fazemos apenas perguntas administrativas necessárias. Não coletamos dados de saúde nem automatizamos aconselhamento clínico.",
  },
  {
    title: "Marcar a avaliação no calendário",
    target: "clinic-calendar",
    narration:
      "A agenda confirma horário, responsável e lembrete permitido. A avaliação é feita por profissional da clínica; o app não diagnostica.",
  },
  {
    title: "Explicar opções e deixar a pessoa decidir",
    target: "sales-journey",
    narration:
      "Depois da avaliação, a equipe habilitada explica as opções aprovadas. A pessoa pode seguir ou encerrar sem pressão; cada etapa fica registrada.",
  },
  {
    title: "Manter relacionamento com consentimento",
    target: "clinic-relationship",
    narration:
      "Pós-atendimento, satisfação, retorno e indicação só acontecem com mensagens aprovadas e permissão. Toda resposta negativa gera acompanhamento humano.",
  },
  {
    title: "Aprender, governar e escalar",
    target: "ecosystem",
    narration:
      "A clínica acompanha SLA, agenda, comparecimento e satisfação. Aumentamos canais ou automação apenas quando processo, segurança e capacidade sustentam.",
  },
];

const journeySteps = [
  { key: "chegada", label: "Marketing / contato" },
  { key: "resposta", label: "Resposta" },
  { key: "qualificacao", label: "Qualificação" },
  { key: "agenda", label: "Avaliação na agenda" },
  { key: "decisao", label: "Opções / decisão" },
  { key: "relacao", label: "Pós-atendimento" },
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
  if (index === 2) return !["novo", "respondido"].includes(stage);
  if (index === 3) {
    return [
      "agendado",
      "ausente",
      "reagendado",
      "avaliacao_realizada",
      "opcoes_apresentadas",
      "cliente_seguiu",
      "encerrado",
      "pos_atendimento",
      "indicacao",
    ].includes(stage);
  }
  if (index === 4) {
    return ["opcoes_apresentadas", "cliente_seguiu", "encerrado", "pos_atendimento", "indicacao"].includes(stage);
  }
  return ["pos_atendimento", "indicacao"].includes(stage);
}

function currentStep(stage: DemoStage) {
  if (stage === "novo") return 0;
  if (stage === "respondido") return 1;
  if (stage === "qualificado") return 2;
  if (["agendado", "ausente", "reagendado"].includes(stage)) return 3;
  if (["avaliacao_realizada", "opcoes_apresentadas", "cliente_seguiu", "encerrado"].includes(stage)) return 4;
  return 5;
}

function stageLabel(stage: DemoStage) {
  const labels: Record<DemoStage, string> = {
    novo: "Aguardando resposta",
    respondido: "Resposta simulada",
    qualificado: "Qualificação administrativa",
    agendado: "Horário reservado",
    ausente: "Não compareceu",
    reagendado: "Reagendamento oferecido",
    avaliacao_realizada: "Avaliação profissional concluída",
    opcoes_apresentadas: "Opções explicadas pela clínica",
    cliente_seguiu: "Cliente decidiu seguir",
    encerrado: "Encerrado sem pressão",
    pos_atendimento: "Pós-atendimento registrado",
    indicacao: "Indicação opcional solicitada",
  };
  return labels[stage];
}

export function ClinicExperienceDemo() {
  const [stage, setStage] = useState<DemoStage>("novo");
  const [tourIndex, setTourIndex] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const [source, setSource] = useState("Instagram orgânico");
  const [selectedSlot, setSelectedSlot] = useState("Amanhã · 14h30");

  const responseCount = 23 + (stage === "novo" ? 0 : 1);
  const bookedCount =
    8 +
    ([
      "agendado",
      "ausente",
      "reagendado",
      "avaliacao_realizada",
      "opcoes_apresentadas",
      "cliente_seguiu",
      "encerrado",
      "pos_atendimento",
      "indicacao",
    ].includes(stage)
      ? 1
      : 0);
  const attendedCount =
    6 +
    ([
      "avaliacao_realizada",
      "opcoes_apresentadas",
      "cliente_seguiu",
      "encerrado",
      "pos_atendimento",
      "indicacao",
    ].includes(stage)
      ? 1
      : 0);

  function resetDemo() {
    setStage("novo");
    setSource("Instagram orgânico");
    setSelectedSlot("Amanhã · 14h30");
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

  function simulateQualification() {
    setStage("qualificado");
    setNotice("Contato qualificado apenas por disponibilidade e interesse administrativo; nenhum dado clínico foi registrado.");
  }

  function simulateBooking() {
    setStage("agendado");
    setNotice(`Avaliação fictícia reservada para ${selectedSlot} com a equipe da clínica.`);
  }

  function simulateNoShow() {
    setStage("ausente");
    setNotice("Ausência fictícia registrada. O próximo passo é oferecer reagendamento.");
  }

  function simulateReschedule() {
    setSelectedSlot("Amanhã · 16h00");
    setStage("reagendado");
    setNotice("Opção de reagendamento demonstrada. Nenhuma agenda real foi alterada.");
  }

  function simulateAttendance() {
    setStage("avaliacao_realizada");
    setNotice("Avaliação concluída no cenário pela equipe profissional. Nenhum diagnóstico ou dado clínico foi inserido.");
  }

  function simulateOptions() {
    setStage("opcoes_apresentadas");
    setNotice("Opções aprovadas foram explicadas pela equipe da clínica; a pessoa escolhe sem pressão.");
  }

  function simulateDecision() {
    setStage("cliente_seguiu");
    setNotice("Decisão fictícia registrada. A clínica confirma os próximos passos diretamente com a pessoa.");
  }

  function simulateDecline() {
    setStage("encerrado");
    setNotice("Contato encerrado com respeito. Nenhuma sequência automática será enviada.");
  }

  function simulateAftercare() {
    setStage("pos_atendimento");
    setNotice("Check-in de relacionamento simulado conforme consentimento; sem conteúdo clínico.");
  }

  function simulateReferral() {
    setStage("indicacao");
    setNotice("Pedido de indicação opcional demonstrado após a experiência; sem compartilhar contatos automaticamente.");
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

      <section id="clinic-acquisition" className="card card-pad">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="eyebrow">01 · Marketing e aquisição</div>
            <h2 className="mt-1 text-[22px]">Cada canal leva à mesma experiência.</h2>
          </div>
          <p className="max-w-[56ch] text-[12px] leading-relaxed text-muted">
            Começar com canais que a equipe consegue atender. Identificar a origem, medir conversas
            qualificadas e só então ampliar investimento.
          </p>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {[
            {
              title: "Conteúdo orgânico",
              description: "Educação, confiança e convite claro para conversar.",
              measure: "Conversas qualificadas",
              icon: Megaphone,
            },
            {
              title: "Site e busca",
              description: "Página rápida, serviço explicado e contato rastreável.",
              measure: "Visita → contato",
              icon: TrendingUp,
            },
            {
              title: "Indicações",
              description: "Clientes e parceiros indicam somente com permissão.",
              measure: "Indicações que agendam",
              icon: Share2,
            },
            {
              title: "Eventos, creators e parceiros",
              description: "Conexões presenciais e digitais com origem e retorno registrados.",
              measure: "Conversas → avaliações",
              icon: Users,
            },
            {
              title: "Tráfego pago",
              description: "Testes pequenos, verba limitada e pausa se a agenda lotar.",
              measure: "Custo por contato qualificado",
              icon: TrendingUp,
            },
          ].map((channel) => {
            const Icon = channel.icon;
            return (
              <article key={channel.title} className="rounded-xl border border-line bg-shell/30 p-3.5">
                <Icon className="h-4 w-4 text-gold" />
                <h3 className="mt-3 text-[13px] font-semibold">{channel.title}</h3>
                <p className="mt-1 min-h-[3.5em] text-[11px] leading-relaxed text-muted">
                  {channel.description}
                </p>
                <p className="mt-3 border-t border-line pt-2.5 text-[10px] font-medium">
                  Medir: {channel.measure}
                </p>
              </article>
            );
          })}
        </div>
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-gold/30 bg-gold/5 p-3.5 text-[12px] leading-relaxed">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          <p>
            <strong>Ordem segura:</strong> validar oferta e atendimento com canais orgânicos e
            indicações → criar uma entrada comum com origem registrada → organizar site e rastreamento
            → testar mídia paga com teto de verba → ampliar apenas quando SLA, agenda, margem e
            satisfação estiverem saudáveis.
          </p>
        </div>
      </section>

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

      <section id="sales-journey" className="grid gap-5 xl:grid-cols-[1.15fr_.85fr]">
        <div id="demo-contact" className="card card-pad">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="eyebrow">02 · Atendimento e qualificação</div>
              <h2 className="mt-1 text-[23px]">Pessoa interessada · perfil fictício</h2>
              <p className="mt-1 text-[12px] text-muted">
                {source} · Hoje, 09:12 · conversa iniciada pela pessoa · sem informação clínica
              </p>
            </div>
            <span className="badge border-blue/25 bg-blue/5 text-blue">{stageLabel(stage)}</span>
          </div>

          <label className="mt-4 block max-w-sm text-[11px] font-medium text-muted" htmlFor="lead-source">
            Origem atribuída ao contato (simulada)
            <select
              id="lead-source"
              className="input mt-1.5 w-full"
              value={source}
              onChange={(event) => setSource(event.target.value)}
            >
              <option>Instagram orgânico</option>
              <option>Google / site</option>
              <option>Tráfego pago</option>
              <option>Indicação autorizada</option>
              <option>Evento ou parceiro</option>
            </select>
          </label>

          <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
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
              Prévia de resposta para aprovação da clínica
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

          {["agendado", "avaliacao_realizada", "opcoes_apresentadas", "cliente_seguiu", "encerrado", "pos_atendimento", "indicacao"].includes(stage) && (
            <div className="mt-4 flex items-start gap-2 rounded-lg border border-green/25 bg-green/5 px-3.5 py-3 text-sm">
              <CalendarCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-green" />
              <span>Avaliação simulada: {selectedSlot}, com profissional da clínica. Confirmação e lembrete dependem da autorização e do fluxo aprovado.</span>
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
          {stage === "avaliacao_realizada" && (
            <div className="mt-4 flex items-start gap-2 rounded-lg border border-green/25 bg-green/5 px-3.5 py-3 text-sm">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green" />
              <span>A avaliação cabe à profissional habilitada. O sistema organiza o fluxo, mas não gera diagnóstico nem recomendação clínica.</span>
            </div>
          )}
          {stage === "encerrado" && (
            <div className="mt-4 flex items-start gap-2 rounded-lg border border-line bg-shell/40 px-3.5 py-3 text-sm">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
              <span>Decisão respeitada. O fluxo para aqui, sem insistência nem mensagens não autorizadas.</span>
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            {stage === "novo" && (
              <button type="button" className="btn btn-primary" onClick={simulateResponse}>
                <MessageCircle className="h-4 w-4" /> Simular resposta
              </button>
            )}
            {stage === "respondido" && (
              <button type="button" className="btn btn-primary" onClick={simulateQualification}>
                <CheckCircle2 className="h-4 w-4" /> Qualificar contato
              </button>
            )}
            {stage === "qualificado" && (
              <button type="button" className="btn btn-primary" onClick={simulateBooking}>
                <CalendarCheck2 className="h-4 w-4" /> Reservar avaliação
              </button>
            )}
            {stage === "agendado" && (
              <>
                <button type="button" className="btn btn-primary" onClick={simulateAttendance}>
                  <CheckCircle2 className="h-4 w-4" /> Registrar avaliação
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
                <CheckCircle2 className="h-4 w-4" /> Registrar avaliação
              </button>
            )}
            {stage === "avaliacao_realizada" && (
              <button type="button" className="btn btn-primary" onClick={simulateOptions}>
                Explicar opções da clínica
              </button>
            )}
            {stage === "opcoes_apresentadas" && (
              <>
                <button type="button" className="btn btn-primary" onClick={simulateDecision}>
                  Registrar decisão de seguir
                </button>
                <button type="button" className="btn" onClick={simulateDecline}>
                  Encerrar sem pressão
                </button>
              </>
            )}
            {stage === "cliente_seguiu" && (
              <button type="button" className="btn btn-primary" onClick={simulateAftercare}>
                <HeartHandshake className="h-4 w-4" /> Simular pós-atendimento
              </button>
            )}
            {stage === "pos_atendimento" && (
              <button type="button" className="btn btn-primary" onClick={simulateReferral}>
                <Share2 className="h-4 w-4" /> Pedir indicação opcional
              </button>
            )}
            {["indicacao", "encerrado"].includes(stage) && (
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
                ["Decisão", "Propostas apresentadas → adesões (medir no sistema real)"],
                ["Continuidade", "Retornos, satisfação e indicações consentidas"],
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

      <section id="clinic-calendar" className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
        <div className="card card-pad">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-blue" />
            <div>
              <div className="eyebrow">03 · Calendário operacional</div>
              <h2 className="mt-1 text-[22px]">Do contato à agenda confirmada.</h2>
            </div>
          </div>
          <p className="mt-3 text-[12px] leading-relaxed text-muted">
            A equipe define disponibilidade, responsável, duração e regras de confirmação. A agenda
            abaixo é local e fictícia; não bloqueia horários reais.
          </p>
          <label className="mt-4 block text-[11px] font-medium text-muted" htmlFor="appointment-slot">
            Horário para a avaliação (cenário)
            <select
              id="appointment-slot"
              className="input mt-1.5 w-full"
              value={selectedSlot}
              onChange={(event) => setSelectedSlot(event.target.value)}
            >
              <option>Amanhã · 14h30</option>
              <option>Amanhã · 16h00</option>
              <option>Quinta-feira · 09h00</option>
            </select>
          </label>
          <div className="mt-4 rounded-lg border border-blue/20 bg-blue/5 p-3.5 text-[12px] leading-relaxed">
            <p className="font-semibold">Regra de operação</p>
            <p className="mt-1 text-muted">
              Só confirmar depois de validar disponibilidade e consentimento. Avaliação e decisão
              clínica permanecem com profissional habilitado.
            </p>
          </div>
        </div>

        <div className="card card-pad">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="eyebrow">Agenda da equipe · demonstração</div>
              <h3 className="mt-1 text-[18px]">Próximos compromissos</h3>
            </div>
            <span className="badge border-line bg-shell/50 text-muted">Fuso local</span>
          </div>
          <div className="mt-4 space-y-3">
            <div className="flex gap-3 rounded-lg border border-line p-3.5">
              <span className="min-w-[7.5rem] text-[12px] font-semibold">09h00 · diário</span>
              <div>
                <p className="text-[12px] font-medium">Revisar novas conversas e responsáveis</p>
                <p className="mt-1 text-[11px] text-muted">Operação · fila e SLA</p>
              </div>
            </div>
            <div className={`flex gap-3 rounded-lg border p-3.5 ${bookedCount > 8 ? "border-green/25 bg-green/5" : "border-dashed border-line bg-shell/20"}`}>
              <span className="min-w-[7.5rem] text-[12px] font-semibold">
                {bookedCount > 8 ? selectedSlot : "Horário livre"}
              </span>
              <div>
                <p className="text-[12px] font-medium">
                  {bookedCount > 8 ? "Avaliação inicial · pessoa fictícia" : "Avaliação inicial · aguardando reserva"}
                </p>
                <p className="mt-1 text-[11px] text-muted">
                  {bookedCount > 8 ? stageLabel(stage) : "Escolha o horário e avance o contato qualificado."}
                </p>
              </div>
            </div>
            {["pos_atendimento", "indicacao"].includes(stage) && (
              <div className="flex gap-3 rounded-lg border border-blue/20 bg-blue/5 p-3.5">
                <span className="min-w-[7.5rem] text-[12px] font-semibold">D+7 · consentido</span>
                <div>
                  <p className="text-[12px] font-medium">Check-in de relacionamento</p>
                  <p className="mt-1 text-[11px] text-muted">Mensagem neutra; retorno clínico tratado pela equipe.</p>
                </div>
              </div>
            )}
            <div className="flex gap-3 rounded-lg border border-line p-3.5">
              <span className="min-w-[7.5rem] text-[12px] font-semibold">16h00 · diário</span>
              <div>
                <p className="text-[12px] font-medium">Revisar pendências e reagendamentos</p>
                <p className="mt-1 text-[11px] text-muted">Responsável de atendimento · sem dados clínicos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="customer-journey" className="grid gap-5 lg:grid-cols-2">
        <div className="card card-pad">
          <div className="eyebrow">Para quem procura a clínica</div>
          <h2 className="mt-1 text-[22px]">Clareza, escolha e respeito.</h2>
          <div className="mt-4 space-y-3">
            {[
              ["01", "Descobre e entra em contato", "Entende a proposta e escolhe o canal para conversar."],
              ["02", "Recebe resposta e agenda", "Sabe quem respondeu, quando será atendida e como se preparar."],
              ["03", "Faz avaliação profissional", "A profissional habilitada avalia; o sistema não diagnostica."],
              ["04", "Decide com autonomia", "Recebe opções aprovadas, valores e próximos passos sem pressão."],
              ["05", "Tem continuidade", "Check-in, retorno ou indicação apenas com consentimento."],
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
              ["Aquisição", "Canal, campanha, custo e contatos qualificados."],
              ["Responsável", "Quem responde, SLA e próximo passo."],
              ["Agenda", "Disponibilidade, confirmação, presença e reagendamento."],
              ["Vendas", "Proposta explicada, decisão e conversão por serviço."],
              ["Relacionamento", "Satisfação, retorno, recuperação e indicação."],
              ["Aprendizado", "Gargalo comprovado e um teste por ciclo."],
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

      <section id="clinic-relationship" className="grid gap-5 lg:grid-cols-[1.05fr_.95fr]">
        <div className="card card-pad">
          <div className="flex items-center gap-2">
            <HeartHandshake className="h-5 w-5 text-gold" />
            <div>
              <div className="eyebrow">04 · Relacionamento e retenção</div>
              <h2 className="mt-1 text-[22px]">A experiência continua depois da venda.</h2>
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              ["Pós-atendimento", "Orientações aprovadas e canal claro para falar com a equipe."],
              ["Satisfação", "Pergunta curta; nota baixa abre tarefa humana, não automação."],
              ["Retorno", "Convite no momento definido pela clínica, com permissão."],
              ["Indicação", "Pedido opcional após boa experiência; nunca compartilhar contatos sem autorização."],
            ].map(([title, description]) => (
              <div key={title} className="rounded-lg border border-line p-3.5">
                <p className="text-[12px] font-semibold">{title}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">{description}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-muted">
            Indicadores: satisfação, taxa de retorno, recompra por serviço, indicação convertida,
            descadastro e tempo para resolver uma reclamação. Comparar por coorte e período, não
            premiar volume às custas da qualidade.
          </p>
        </div>
        <div className="card card-pad">
          <div className="eyebrow">Ciclo de melhoria</div>
          <h3 className="mt-1 text-[20px]">Um número → uma decisão → um teste.</h3>
          <div className="mt-4 space-y-2.5">
            {[
              ["Toda semana", "Ver fila, SLA, agendamentos e faltas; resolver bloqueios."],
              ["Todo mês", "Comparar origem, custo, conversão, margem, satisfação e retorno."],
              ["A cada teste", "Definir hipótese, responsável, limite de gasto e critério de pausa."],
              ["Antes de escalar", "Validar capacidade da equipe, processo, acesso e qualidade dos dados."],
            ].map(([cadence, action]) => (
              <div key={cadence} className="flex gap-3 border-b border-line pb-2.5 last:border-0 last:pb-0">
                <span className="min-w-[6.25rem] text-[11px] font-semibold">{cadence}</span>
                <p className="text-[11px] leading-relaxed text-muted">{action}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-lg border border-blue/20 bg-blue/5 p-3.5 text-[11px] leading-relaxed">
            <strong>Governança:</strong> acesso por função, dados mínimos, registro de consentimento,
            revisão de mensagens e encaminhamento humano para qualquer questão clínica.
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
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            ["Marketing", "Produz conteúdo e campanhas; registra canal, custo e resultado."],
            ["Atendimento", "Responde, qualifica administrativamente, agenda e acompanha SLA."],
            ["Profissional habilitado", "Avalia, explica opções clínicas e define conduta fora da automação."],
            ["Gestão + IA", "Gestão define metas e limites. IA pode rascunhar conteúdo e resumir tendências; pessoas revisam e aprovam."],
          ].map(([role, responsibility]) => (
            <div key={role} className="rounded-lg border border-line bg-shell/30 p-3.5">
              <p className="text-[12px] font-semibold">{role}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">{responsibility}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg border border-blue/20 bg-blue/5 p-3.5 text-[11px] leading-relaxed">
          <strong>Fluxo de governança:</strong> canal → conversa → agenda → avaliação profissional →
          proposta e decisão → atendimento → relacionamento → métricas → melhoria. Tecnologia
          conecta etapas com acesso mínimo, consentimento e registro; nenhuma integração está ativa nesta demo.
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
