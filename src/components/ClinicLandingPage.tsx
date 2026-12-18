import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Clock,
  Eye,
  Film,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  SunMedium,
} from 'lucide-react';
import { AugeLogo } from './AugeLogo';
import {
  buildWhatsappMessage,
  clinicExperienceImg,
  DIFFERENTIALS,
  heroClinicImg,
  NIELSEN_ANNOTATIONS,
  PROCEDURES,
  RESULTS_CASES,
  SCHEDULER_PERIODS,
  SCHEDULER_PROCEDURES,
  TESTIMONIALS,
} from '../data/clinicData';

export interface ClinicLandingPageProps {
  /** 'interactive' in live browser; 'mobile-frame' or 'desktop-frame' inside Remotion */
  renderContext?: 'interactive' | 'mobile-frame' | 'desktop-frame';
  /** Controlled scroll offset (px) inside Remotion mockups */
  forcedScrollY?: number;
  /** Controlled progress bar percentage (0-100) inside Remotion mockups */
  forcedScrollProgress?: number;
  /** Deterministic selected procedure inside Remotion */
  forcedProcedureId?: string;
  /** Deterministic selected period inside Remotion */
  forcedPeriod?: string;
  /** Deterministic hovered procedure card inside Remotion */
  hoveredProcedureId?: string | null;
  /** Deterministic pressed/active WhatsApp CTA state inside Remotion */
  whatsappPressed?: boolean;
  /** Displays 60-30-10 ratio bar and Nielsen heuristic badges */
  showUxInspector?: boolean;
  onToggleUxInspector?: () => void;
  onOpenReelPreview?: () => void;
}

const PROCEDURE_ICONS = {
  lentes: Sparkles,
  hof: Smile,
  clareamento: SunMedium,
} as const;

export const ClinicLandingPage: React.FC<ClinicLandingPageProps> = ({
  renderContext = 'interactive',
  forcedScrollY = 0,
  forcedScrollProgress = 0,
  forcedProcedureId,
  forcedPeriod,
  hoveredProcedureId = null,
  whatsappPressed = false,
  showUxInspector = false,
  onToggleUxInspector,
  onOpenReelPreview,
}) => {
  const isInteractive = renderContext === 'interactive';
  const isMobileFrame = renderContext === 'mobile-frame';
  const isDesktopFrame = renderContext === 'desktop-frame';

  const [selectedProcedureId, setSelectedProcedureId] = useState<string>('lentes');
  const [selectedPeriod, setSelectedPeriod] = useState<string>(SCHEDULER_PERIODS[1]);
  const [activeCaseIndex, setActiveCaseIndex] = useState<number>(0);
  const [showInitialState, setShowInitialState] = useState<boolean>(false);
  const [bookingConfirmed, setBookingConfirmed] = useState<boolean>(false);

  const activeProcedureId = forcedProcedureId ?? selectedProcedureId;
  const activePeriod = forcedPeriod ?? selectedPeriod;
  const isWhatsappActive = whatsappPressed || bookingConfirmed;

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const whatsappMessage = buildWhatsappMessage(activeProcedureId, activePeriod);
  const whatsappUrl = `https://wa.me/5562999990000?text=${encodeURIComponent(whatsappMessage)}`;

  const handleSelectProcedure = (procId: string) => {
    if (!isInteractive) return;
    setSelectedProcedureId(procId);
    setBookingConfirmed(false);
    const el = document.getElementById('pre-agendamento');
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleConfirmWhatsapp = () => {
    if (!isInteractive) return;
    setBookingConfirmed(true);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  // Layout helpers avoiding viewport-based media queries when rendered inside Remotion frames
  const containerClass = isMobileFrame
    ? 'mx-auto w-full px-4'
    : isDesktopFrame
      ? 'mx-auto w-full max-w-[1160px] px-10'
      : 'mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10';

  const heroGridClass = isMobileFrame
    ? 'grid grid-cols-1 gap-6'
    : isDesktopFrame
      ? 'grid grid-cols-12 gap-10 items-center'
      : 'grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center';

  const proceduresGridClass = isMobileFrame
    ? 'grid grid-cols-1 gap-4'
    : isDesktopFrame
      ? 'grid grid-cols-3 gap-6'
      : 'grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7';

  const testimonialsGridClass = isMobileFrame
    ? 'grid grid-cols-1 gap-3.5'
    : isDesktopFrame
      ? 'grid grid-cols-3 gap-6'
      : 'grid grid-cols-1 md:grid-cols-3 gap-6';

  const experiencesGridClass = isMobileFrame
    ? 'grid grid-cols-1 gap-6'
    : isDesktopFrame
      ? 'grid grid-cols-12 gap-10 items-center'
      : 'grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center';

  const activeCase = RESULTS_CASES[activeCaseIndex] ?? RESULTS_CASES[0];

  const renderUxBadge = (key: keyof typeof NIELSEN_ANNOTATIONS) => {
    if (!showUxInspector) return null;
    const item = NIELSEN_ANNOTATIONS[key];
    return (
      <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-champagne/50 bg-pine px-3 py-1 text-[11px] font-medium text-alabaster shadow-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
        <span className="font-mono uppercase tracking-wider text-champagne">UX • {item.heuristic}</span>
        <span className="text-alabaster/75">{item.detail}</span>
      </div>
    );
  };

  return (
    <div
      className={`relative bg-alabaster text-pine font-sans ${
        isInteractive ? 'min-h-screen' : 'h-full w-full overflow-hidden'
      }`}
    >
      {/* FIXED TOP CHROME: Auge Showcase Bar + Lumière Navbar + Scroll Progress */}
      <header
        className={`${
          isInteractive ? 'sticky top-0' : 'absolute inset-x-0 top-0'
        } z-40 w-full`}
      >
        {/* Simulated iOS Status Bar in mobile mockup frame so Dynamic Island never obscures Showcase Bar */}
        {isMobileFrame && (
          <div className="flex items-center justify-between bg-pine px-6 pt-2.5 pb-1 text-[10px] font-semibold text-alabaster">
            <span>9:41</span>
            <div className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-3 rounded-[2px] border border-alabaster/70 p-[1px]">
                <span className="block h-full w-full bg-alabaster" />
              </span>
            </div>
          </div>
        )}

        {/* Auge Soluções Digitais Showcase Bar */}
        <div
          className={`bg-pine text-alabaster border-b border-alabaster/10 ${
            isMobileFrame ? 'px-3.5 py-1.5' : 'px-4 sm:px-8 py-2'
          }`}
        >
          <div
            className={`mx-auto flex items-center justify-between gap-2 ${
              isDesktopFrame ? 'max-w-[1160px]' : isInteractive ? 'max-w-6xl' : 'w-full'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <AugeLogo variant="markOnly" size={isMobileFrame ? 14 : 18} />
              <span
                className={`font-mono uppercase tracking-[0.16em] text-alabaster/90 truncate ${
                  isMobileFrame ? 'text-[9px]' : 'text-[10px] sm:text-[11px]'
                }`}
              >
                SHOWCASE • AUGE SOLUÇÕES DIGITAIS
              </span>
            </div>

            {isInteractive ? (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onToggleUxInspector}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all ${
                    showUxInspector
                      ? 'border-champagne bg-champagne text-pine'
                      : 'border-alabaster/20 bg-alabaster/5 text-alabaster/90 hover:border-champagne/60'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Inspetor UX (60-30-10)</span>
                  <span className="sm:hidden">UX</span>
                </button>
                {onOpenReelPreview && (
                  <button
                    type="button"
                    onClick={onOpenReelPreview}
                    className="inline-flex items-center gap-1.5 rounded-full border border-champagne/60 bg-champagne/15 px-3 py-1 text-[11px] font-semibold text-champagne transition-all hover:bg-champagne hover:text-pine"
                  >
                    <Film className="h-3.5 w-3.5" />
                    <span>Ver Reel 9:16</span>
                  </button>
                )}
              </div>
            ) : (
              <span className="font-mono text-[9px] uppercase tracking-widest text-champagne shrink-0">
                60·30·10
              </span>
            )}
          </div>

          {/* 60-30-10 Live Legend Strip when UX Inspector is ON */}
          {showUxInspector && isInteractive && (
            <div className="mx-auto mt-2 flex max-w-6xl flex-wrap items-center justify-between gap-2 border-t border-alabaster/10 pt-2 text-[11px]">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono uppercase tracking-wider text-champagne">
                  Proporção 60-30-10:
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm border border-alabaster/40 bg-alabaster" />
                  <span>60% Alabastro (#F7F6F2)</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm border border-alabaster/40 bg-pine-light" />
                  <span>30% Verde-Petróleo (#1A2421)</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-champagne" />
                  <span>10% Dourado Champagne (#C5A059)</span>
                </span>
              </div>
              <span className="text-alabaster/70">
                6 Heurísticas de Nielsen visíveis em cada dobra
              </span>
            </div>
          )}
        </div>

        {/* Sticky Lumière Navbar */}
        <nav
          className={`relative bg-alabaster/95 backdrop-blur-md border-b border-pine/10 ${
            isMobileFrame ? 'px-4 py-2.5' : 'px-4 sm:px-8 py-3.5'
          }`}
        >
          <div
            className={`mx-auto flex items-center justify-between gap-3 ${
              isDesktopFrame ? 'max-w-[1160px]' : isInteractive ? 'max-w-6xl' : 'w-full'
            }`}
          >
            <a
              href={isInteractive ? '#topo' : undefined}
              className="flex flex-col leading-none group"
            >
              <span
                className={`font-serif font-semibold tracking-[0.18em] text-pine ${
                  isMobileFrame ? 'text-[17px]' : 'text-xl sm:text-2xl'
                }`}
              >
                LUMIÈRE
              </span>
              <span
                className={`font-sans uppercase tracking-[0.22em] text-pine-muted ${
                  isMobileFrame ? 'text-[7px] mt-0.5' : 'text-[8.5px] mt-1'
                }`}
              >
                Odontologia &amp; Estética Facial
              </span>
            </a>

            {!isMobileFrame && (
              <div
                className={`${
                  isDesktopFrame ? 'flex' : 'hidden md:flex'
                } items-center gap-7 text-xs font-medium tracking-wide text-pine/80`}
              >
                <a href="#procedimentos" className="hover:text-pine transition-colors">
                  Procedimentos
                </a>
                <a href="#experiencia" className="hover:text-pine transition-colors">
                  Experiência
                </a>
                <a href="#resultados" className="hover:text-pine transition-colors">
                  Resultados
                </a>
                <a href="#pre-agendamento" className="hover:text-pine transition-colors">
                  Agendamento
                </a>
              </div>
            )}

            <a
              href={isInteractive ? '#pre-agendamento' : undefined}
              className={`inline-flex items-center gap-1.5 rounded-full bg-champagne font-semibold text-pine shadow-sm transition-all hover:bg-champagne-dark ${
                isMobileFrame
                  ? 'px-3 py-1.5 text-[10px]'
                  : 'px-4 py-2 text-xs'
              }`}
            >
              <span>{isMobileFrame ? 'Agendar' : 'Avaliação Personalizada'}</span>
              <ArrowRight className={isMobileFrame ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
            </a>
          </div>

          {/* Scroll Progress Indicator (Nielsen #1: Visibility of System Status) */}
          <div className="absolute inset-x-0 bottom-0 h-[2.5px] bg-pine/10 overflow-hidden">
            {isInteractive ? (
              <motion.div
                className="h-full bg-champagne origin-left"
                style={{ scaleX: smoothProgress }}
              />
            ) : (
              <div
                className="h-full bg-champagne"
                style={{ width: `${Math.min(100, Math.max(4, forcedScrollProgress))}%` }}
              />
            )}
          </div>
        </nav>
      </header>

      {/* SCROLLABLE LANDING CONTENT */}
      <main
        id="topo"
        style={
          !isInteractive
            ? {
                paddingTop: isMobileFrame ? 116 : 98,
                transform: `translate3d(0, -${forcedScrollY}px, 0)`,
              }
            : undefined
        }
      >
        {/* SECTION 1: HERO (60% Alabaster backdrop + 30% Pine typography + 10% Champagne CTA) */}
        <section className={isMobileFrame ? 'pt-5 pb-9' : isDesktopFrame ? 'py-12' : 'py-10 sm:py-16 lg:py-20'}>
          <div className={containerClass}>
            {renderUxBadge('hero')}
            <div className={heroGridClass}>
              <div className={isMobileFrame ? '' : isDesktopFrame ? 'col-span-6' : 'lg:col-span-6'}>
                <div
                  className={`inline-flex items-center gap-2 rounded-full border border-champagne/45 bg-champagne/15 px-3 py-1 font-mono uppercase tracking-[0.15em] text-pine ${
                    isMobileFrame ? 'text-[9px] mb-3' : 'text-[10.5px] mb-5'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
                  <span>Estética Dental &amp; Orofacial Sob Medida</span>
                </div>

                <h1
                  className={`font-serif font-medium tracking-tight text-pine leading-[1.06] ${
                    isMobileFrame
                      ? 'text-[31px] mb-3'
                      : isDesktopFrame
                        ? 'text-[52px] mb-5'
                        : 'text-4xl sm:text-5xl lg:text-[54px] mb-5'
                  }`}
                >
                  Um sorriso natural e harmônico — desenhado para o seu rosto.
                </h1>

                <p
                  className={`text-pine-muted leading-relaxed ${
                    isMobileFrame
                      ? 'text-[12.5px] mb-5'
                      : 'text-base sm:text-[17px] mb-7 max-w-xl'
                  }`}
                >
                  Planejamento digital em 3D, lentes ultrafinas e harmonização facial com foco em
                  naturalidade, conforto absoluto e previsibilidade antes da primeira etapa.
                </p>

                <div
                  className={`flex ${
                    isMobileFrame ? 'flex-col gap-2.5 mb-5' : 'flex-wrap items-center gap-3.5 mb-8'
                  }`}
                >
                  <a
                    href={isInteractive ? '#pre-agendamento' : undefined}
                    className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-champagne font-semibold text-pine shadow-[0_12px_28px_-8px_rgba(197,160,89,0.55)] transition-all hover:bg-champagne-dark hover:-translate-y-0.5 ${
                      isMobileFrame ? 'px-5 py-3 text-[12.5px] w-full' : 'px-7 py-3.5 text-sm'
                    }`}
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>Agendar Avaliação Personalizada</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </a>

                  <a
                    href={isInteractive ? '#procedimentos' : undefined}
                    className={`inline-flex items-center justify-center gap-2 rounded-full border border-pine/20 bg-transparent font-medium text-pine transition-colors hover:border-pine/50 ${
                      isMobileFrame ? 'px-4 py-2.5 text-[11.5px] w-full' : 'px-6 py-3.5 text-sm'
                    }`}
                  >
                    <span>Explorar protocolos</span>
                  </a>
                </div>

                {/* Social Proof Strip */}
                <div
                  className={`flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-pine/10 ${
                    isMobileFrame ? 'pt-3.5 text-[10.5px]' : 'pt-5 text-xs sm:text-[13px]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-medium text-pine">
                    <div className="flex items-center text-champagne">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star key={star} className="h-3.5 w-3.5 fill-champagne text-champagne" />
                      ))}
                    </div>
                    <span>4.9 no Google</span>
                    <span className="text-pine-muted">(+420 avaliações)</span>
                  </div>
                  <div className="text-pine-muted">
                    <strong className="font-semibold text-pine">+2.800</strong> pacientes atendidos
                  </div>
                </div>
              </div>

              {/* Hero Image + Live Status Card */}
              <div className={isMobileFrame ? '' : isDesktopFrame ? 'col-span-6' : 'lg:col-span-6'}>
                <div className="relative overflow-hidden rounded-2xl border border-pine/10 bg-alabaster-soft shadow-xl">
                  <img
                    src={heroClinicImg}
                    alt="Recepção arquitetônica em pedra travertino e alabastro da Clínica Lumière"
                    className={`w-full object-cover ${
                      isMobileFrame ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  />
                  <div
                    className={`absolute flex items-center justify-between gap-2 rounded-xl border border-pine/10 bg-alabaster/95 backdrop-blur-md shadow-lg ${
                      isMobileFrame ? 'inset-x-2.5 bottom-2.5 px-3 py-2' : 'inset-x-4 bottom-4 px-4 py-3'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="relative flex h-2.5 w-2.5 shrink-0">
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
                      </span>
                      <div className="leading-tight">
                        <div className={`font-semibold text-pine ${isMobileFrame ? 'text-[10.5px]' : 'text-xs'}`}>
                          Agenda aberta hoje
                        </div>
                        <div className={`text-pine-muted ${isMobileFrame ? 'text-[9px]' : 'text-[11px]'}`}>
                          Avaliação digital em suíte privativa
                        </div>
                      </div>
                    </div>
                    <span
                      className={`rounded-full bg-pine px-2.5 py-1 font-mono font-medium text-champagne ${
                        isMobileFrame ? 'text-[9px]' : 'text-[10.5px]'
                      }`}
                    >
                      15h30 livre
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: FEATURED PROCEDURES (Nielsen: Recognition rather than recall) */}
        <section
          id="procedimentos"
          className={`border-t border-pine/10 ${
            isMobileFrame ? 'py-8' : isDesktopFrame ? 'py-16' : 'py-14 sm:py-20'
          }`}
        >
          <div className={containerClass}>
            {renderUxBadge('procedures')}

            <div className={isMobileFrame ? 'mb-5' : 'mb-10 flex items-end justify-between gap-6'}>
              <div>
                <p
                  className={`font-mono uppercase tracking-[0.2em] text-champagne-dark font-semibold ${
                    isMobileFrame ? 'text-[9.5px] mb-1.5' : 'text-xs mb-2.5'
                  }`}
                >
                  Protocolos em Destaque
                </p>
                <h2
                  className={`font-serif font-medium text-pine leading-tight ${
                    isMobileFrame ? 'text-[26px]' : 'text-3xl sm:text-4xl'
                  }`}
                >
                  Estética precisa, resultado natural
                </h2>
              </div>
              {!isMobileFrame && (
                <p className="hidden sm:block max-w-sm text-sm text-pine-muted">
                  Cada protocolo exibe duração média e objetivo clínico para você escolher com
                  clareza.
                </p>
              )}
            </div>

            <div className={proceduresGridClass}>
              {PROCEDURES.map((proc) => {
                const Icon = PROCEDURE_ICONS[proc.id];
                const isSelected = activeProcedureId === proc.id;
                const isHovered = hoveredProcedureId === proc.id;
                const highlighted = isHovered || (isFrameModeHighlight(renderContext) && isSelected);

                return (
                  <div
                    key={proc.id}
                    onClick={() => handleSelectProcedure(proc.id)}
                    className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                      isInteractive ? 'cursor-pointer hover:-translate-y-1 hover:shadow-xl' : ''
                    } ${
                      highlighted
                        ? 'border-champagne ring-2 ring-champagne/30 shadow-xl'
                        : 'border-pine/10 shadow-sm'
                    }`}
                  >
                    <div className="relative overflow-hidden bg-alabaster-soft">
                      <img
                        src={proc.image}
                        alt={proc.imageAlt}
                        className={`w-full object-cover object-top transition-transform duration-500 ${
                          isInteractive ? 'group-hover:scale-[1.03]' : ''
                        } ${isMobileFrame ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}
                      />
                      <span
                        className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-pine/90 px-2.5 py-1 font-mono text-alabaster backdrop-blur-sm ${
                          isMobileFrame ? 'text-[9px]' : 'text-[10px]'
                        }`}
                      >
                        <Clock className="h-3 w-3 text-champagne" />
                        {proc.duration}
                      </span>
                    </div>

                    <div className={isMobileFrame ? 'flex flex-1 flex-col p-4' : 'flex flex-1 flex-col p-6'}>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span
                          className={`font-mono uppercase tracking-[0.14em] text-champagne-dark font-semibold ${
                            isMobileFrame ? 'text-[9px]' : 'text-[10.5px]'
                          }`}
                        >
                          {proc.tag}
                        </span>
                        <Icon className="h-4 w-4 text-pine/70 shrink-0" />
                      </div>

                      <h3
                        className={`font-serif font-semibold text-pine leading-snug ${
                          isMobileFrame ? 'text-[20px] mb-1.5' : 'text-2xl mb-2.5'
                        }`}
                      >
                        {proc.title}
                      </h3>

                      <p
                        className={`text-pine-muted leading-relaxed ${
                          isMobileFrame ? 'text-[11.5px] mb-3' : 'text-sm mb-4 flex-1'
                        }`}
                      >
                        {proc.description}
                      </p>

                      <div
                        className={`mb-4 flex items-center gap-2 rounded-lg bg-alabaster px-3 py-2 text-pine ${
                          isMobileFrame ? 'text-[10.5px]' : 'text-xs'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5 text-champagne-dark shrink-0" />
                        <span className="font-medium">{proc.benefit}</span>
                      </div>

                      <div
                        className={`mt-auto inline-flex items-center justify-between rounded-xl border px-3.5 py-2.5 font-semibold transition-colors ${
                          highlighted
                            ? 'border-champagne bg-champagne text-pine'
                            : 'border-pine/15 bg-alabaster/70 text-pine group-hover:border-champagne group-hover:bg-champagne'
                        } ${isMobileFrame ? 'text-[11px]' : 'text-xs'}`}
                      >
                        <span>Selecionar para avaliação</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 3: EXPERIENCE & DIFFERENTIALS (30% Deep Pine Authority Block) */}
        <section
          id="experiencia"
          className={`bg-pine text-alabaster ${
            isMobileFrame ? 'py-9' : isDesktopFrame ? 'py-16' : 'py-16 sm:py-22'
          }`}
        >
          <div className={containerClass}>
            {renderUxBadge('differentials')}

            <div className={experiencesGridClass}>
              <div className={isMobileFrame ? '' : isDesktopFrame ? 'col-span-6' : 'lg:col-span-6'}>
                <div className="relative overflow-hidden rounded-2xl border border-alabaster/15 shadow-2xl">
                  <img
                    src={clinicExperienceImg}
                    alt="Suíte clínica com escaneamento digital 3D e acabamento minimalista"
                    className={`w-full object-cover ${
                      isMobileFrame ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pine/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[11px] text-alabaster/90">
                    <span className="font-mono uppercase tracking-wider text-champagne">
                      Suíte Digital 3D
                    </span>
                    <span className="text-alabaster/80">Conforto e precisão sem moldagens</span>
                  </div>
                </div>
              </div>

              <div className={isMobileFrame ? '' : isDesktopFrame ? 'col-span-6' : 'lg:col-span-6'}>
                <p
                  className={`font-mono uppercase tracking-[0.2em] text-champagne ${
                    isMobileFrame ? 'text-[9.5px] mb-1.5' : 'text-xs mb-2.5'
                  }`}
                >
                  A Experiência Lumière
                </p>
                <h2
                  className={`font-serif font-medium text-alabaster leading-tight ${
                    isMobileFrame ? 'text-[26px] mb-4' : 'text-3xl sm:text-4xl mb-6'
                  }`}
                >
                  Atendimento que justifica confiança desde o primeiro contato.
                </h2>

                <div className="divide-y divide-alabaster/12">
                  {DIFFERENTIALS.map((item) => (
                    <div key={item.id} className={isMobileFrame ? 'py-3' : 'py-4'}>
                      <div className="flex items-start gap-3.5">
                        <span className="font-mono text-xs font-semibold text-champagne mt-1 shrink-0">
                          {item.number}
                        </span>
                        <div>
                          <h3
                            className={`font-serif font-semibold text-alabaster ${
                              isMobileFrame ? 'text-[18px] mb-1' : 'text-xl mb-1.5'
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p
                            className={`text-alabaster/75 leading-relaxed ${
                              isMobileFrame ? 'text-[11.5px]' : 'text-sm'
                            }`}
                          >
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className={`grid grid-cols-3 gap-3 border-t border-alabaster/15 ${
                    isMobileFrame ? 'mt-4 pt-4' : 'mt-6 pt-6'
                  }`}
                >
                  <div>
                    <div className={`font-serif font-semibold text-champagne ${isMobileFrame ? 'text-2xl' : 'text-3xl'}`}>
                      98%
                    </div>
                    <div className={`text-alabaster/70 ${isMobileFrame ? 'text-[9.5px]' : 'text-xs'}`}>
                      Precisão digital 3D
                    </div>
                  </div>
                  <div>
                    <div className={`font-serif font-semibold text-champagne ${isMobileFrame ? 'text-2xl' : 'text-3xl'}`}>
                      1:1
                    </div>
                    <div className={`text-alabaster/70 ${isMobileFrame ? 'text-[9.5px]' : 'text-xs'}`}>
                      Suítes reservadas
                    </div>
                  </div>
                  <div>
                    <div className={`font-serif font-semibold text-champagne ${isMobileFrame ? 'text-2xl' : 'text-3xl'}`}>
                      24h
                    </div>
                    <div className={`text-alabaster/70 ${isMobileFrame ? 'text-[9.5px]' : 'text-xs'}`}>
                      Pré-agendamento online
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: BEFORE & AFTER + TESTIMONIALS */}
        <section
          id="resultados"
          className={`bg-alabaster ${
            isMobileFrame ? 'py-8' : isDesktopFrame ? 'py-16' : 'py-14 sm:py-20'
          }`}
        >
          <div className={containerClass}>
            <div className={isMobileFrame ? 'mb-5' : 'mb-9 flex flex-wrap items-end justify-between gap-4'}>
              <div>
                <p
                  className={`font-mono uppercase tracking-[0.2em] text-champagne-dark font-semibold ${
                    isMobileFrame ? 'text-[9.5px] mb-1' : 'text-xs mb-2'
                  }`}
                >
                  Resultados &amp; Depoimentos
                </p>
                <h2
                  className={`font-serif font-medium text-pine leading-tight ${
                    isMobileFrame ? 'text-[26px]' : 'text-3xl sm:text-4xl'
                  }`}
                >
                  Proporções planejadas com sobriedade
                </h2>
              </div>

              {isInteractive && (
                <div className="flex items-center gap-2">
                  {RESULTS_CASES.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveCaseIndex(idx)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        activeCaseIndex === idx
                          ? 'border-pine bg-pine text-alabaster'
                          : 'border-pine/15 bg-white text-pine hover:border-pine/40'
                      }`}
                    >
                      Caso 0{idx + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sober Before / After Case Card */}
            <div
              className={`rounded-2xl border border-pine/10 bg-white shadow-sm overflow-hidden ${
                isMobileFrame ? 'mb-6' : 'mb-10'
              }`}
            >
              <div
                className={
                  isMobileFrame
                    ? 'grid grid-cols-1'
                    : isDesktopFrame
                      ? 'grid grid-cols-12 items-center'
                      : 'grid grid-cols-1 md:grid-cols-12 items-center'
                }
              >
                <div
                  className={`relative overflow-hidden bg-alabaster-soft ${
                    isMobileFrame ? '' : 'md:col-span-5'
                  }`}
                >
                  <img
                    src={activeCase.image}
                    alt={activeCase.title}
                    className={`w-full object-cover object-top transition-all duration-300 ${
                      showInitialState ? 'saturate-50 contrast-90 brightness-95' : ''
                    } ${isMobileFrame ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}
                  />
                  <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-pine/85 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-alabaster">
                    <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
                    <span>{showInitialState ? 'Antes (Simulação)' : 'Resultado Planejado'}</span>
                  </div>
                </div>

                <div
                  className={
                    isMobileFrame
                      ? 'p-4'
                      : isDesktopFrame
                        ? 'col-span-7 p-8'
                        : 'md:col-span-7 p-6 sm:p-8'
                  }
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] uppercase tracking-wider text-champagne-dark font-semibold">
                      {activeCase.subtitle}
                    </span>
                    <span className="rounded-full bg-alabaster px-2.5 py-0.5 text-[11px] font-medium text-pine-muted">
                      {activeCase.durationLabel}
                    </span>
                  </div>

                  <h3
                    className={`font-serif font-semibold text-pine ${
                      isMobileFrame ? 'text-[21px] mb-2' : 'text-2xl mb-2.5'
                    }`}
                  >
                    {activeCase.title}
                  </h3>

                  <p className={`text-pine-muted leading-relaxed ${isMobileFrame ? 'text-[11.5px] mb-3.5' : 'text-sm mb-5'}`}>
                    {activeCase.summary}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-pine/10 pt-3.5">
                    {isInteractive ? (
                      <button
                        type="button"
                        onClick={() => setShowInitialState((prev) => !prev)}
                        className="inline-flex items-center gap-2 rounded-full border border-pine/20 bg-alabaster px-4 py-1.5 text-xs font-semibold text-pine hover:border-champagne transition-colors"
                      >
                        <span>
                          {showInitialState ? 'Ver resultado planejado' : 'Comparar etapa inicial'}
                        </span>
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-pine">
                        <ShieldCheck className="h-3.5 w-3.5 text-champagne-dark" />
                        <span>Aprovação digital prévia</span>
                      </span>
                    )}
                    <span className="text-[10px] text-pine-muted">
                      *Demonstração ilustrativa de layout clínico para portfólio
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Sober Testimonials */}
            <div className={testimonialsGridClass}>
              {TESTIMONIALS.map((item) => (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl border border-pine/10 bg-white shadow-sm ${
                    isMobileFrame ? 'p-4' : 'p-6'
                  }`}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-0.5">
                        {[0, 1, 2, 3, 4].map((star) => (
                          <Star key={star} className="h-3.5 w-3.5 fill-champagne text-champagne" />
                        ))}
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-pine-muted">
                        Google {item.rating}
                      </span>
                    </div>
                    <p
                      className={`text-pine leading-relaxed ${
                        isMobileFrame ? 'text-[11.5px] mb-3' : 'text-sm mb-5'
                      }`}
                    >
                      “{item.quote}”
                    </p>
                  </div>
                  <div className="border-t border-pine/8 pt-3 flex items-center justify-between text-xs">
                    <span className="font-semibold text-pine">{item.name}</span>
                    <span className="text-pine-muted">{item.procedure}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: GUIDED PRE-SCHEDULER + FINAL CTA (Nielsen: Error Prevention) */}
        <section
          id="pre-agendamento"
          className={`border-t border-pine/10 bg-alabaster ${
            isMobileFrame ? 'py-8' : isDesktopFrame ? 'py-16' : 'py-14 sm:py-20'
          }`}
        >
          <div className={containerClass}>
            {renderUxBadge('scheduler')}

            <div
              className={`mx-auto rounded-3xl border border-pine/12 bg-white shadow-xl ${
                isMobileFrame ? 'p-4' : isDesktopFrame ? 'max-w-4xl p-10' : 'max-w-4xl p-6 sm:p-10'
              }`}
            >
              <div className="text-center mb-6">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full bg-champagne/15 px-3 py-1 font-mono uppercase tracking-[0.16em] text-pine font-semibold ${
                    isMobileFrame ? 'text-[9px] mb-2' : 'text-[10.5px] mb-3'
                  }`}
                >
                  <CalendarCheck className="h-3.5 w-3.5 text-champagne-dark" />
                  <span>Agendamento Guiado • Sem Formulários Longos</span>
                </span>
                <h2
                  className={`font-serif font-medium text-pine leading-tight ${
                    isMobileFrame ? 'text-[24px]' : 'text-3xl sm:text-4xl'
                  }`}
                >
                  Reserve sua Avaliação Personalizada
                </h2>
                <p className={`mt-1.5 text-pine-muted ${isMobileFrame ? 'text-[11px]' : 'text-sm'}`}>
                  Selecione procedimento e período preferido — geramos sua mensagem pronta no
                  WhatsApp.
                </p>
              </div>

              {/* Step 1: Guided Procedure Selection */}
              <div className="mb-4">
                <label
                  className={`block font-mono uppercase tracking-[0.14em] text-pine-muted mb-2 ${
                    isMobileFrame ? 'text-[9.5px]' : 'text-[11px]'
                  }`}
                >
                  1. Qual é o seu objetivo principal?
                </label>
                <div className={`grid gap-2 ${isMobileFrame ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'}`}>
                  {SCHEDULER_PROCEDURES.map((opt) => {
                    const selected = activeProcedureId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          if (isInteractive) {
                            setSelectedProcedureId(opt.id);
                            setBookingConfirmed(false);
                          }
                        }}
                        className={`rounded-xl border px-3 py-2.5 text-left font-medium transition-all ${
                          selected
                            ? 'border-champagne bg-pine text-alabaster shadow-md ring-2 ring-champagne/30'
                            : 'border-pine/15 bg-alabaster/60 text-pine hover:border-pine/35'
                        } ${isMobileFrame ? 'text-[10.5px]' : 'text-xs'}`}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="leading-tight">{opt.label}</span>
                          {selected && <Check className="h-3.5 w-3.5 text-champagne shrink-0" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Guided Period Selection */}
              <div className="mb-5">
                <label
                  className={`block font-mono uppercase tracking-[0.14em] text-pine-muted mb-2 ${
                    isMobileFrame ? 'text-[9.5px]' : 'text-[11px]'
                  }`}
                >
                  2. Melhor período para contato e consulta:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {SCHEDULER_PERIODS.map((period) => {
                    const selected = activePeriod === period;
                    return (
                      <button
                        key={period}
                        type="button"
                        onClick={() => {
                          if (isInteractive) {
                            setSelectedPeriod(period);
                            setBookingConfirmed(false);
                          }
                        }}
                        className={`rounded-xl border px-2.5 py-2.5 text-center font-medium transition-all ${
                          selected
                            ? 'border-champagne bg-champagne text-pine font-semibold shadow-sm'
                            : 'border-pine/15 bg-alabaster/60 text-pine hover:border-pine/35'
                        } ${isMobileFrame ? 'text-[10px]' : 'text-xs'}`}
                      >
                        {period}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Auto-generated Message Preview (Error Prevention + Visibility) */}
              <div
                className={`mb-5 rounded-xl border border-pine/10 bg-alabaster p-3.5 ${
                  isMobileFrame ? 'text-[10.5px]' : 'text-xs sm:text-[13px]'
                }`}
              >
                <div className="mb-1 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-wider text-pine-muted">
                  <span>Mensagem automática para o WhatsApp</span>
                  <span className="text-emerald-700 font-semibold">Pronta para enviar</span>
                </div>
                <p className="text-pine italic leading-relaxed">“{whatsappMessage}”</p>
              </div>

              {/* Primary Conversion CTA (10% Champagne Highlight) */}
              <button
                type="button"
                onClick={handleConfirmWhatsapp}
                className={`w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-champagne font-bold text-pine transition-all ${
                  isWhatsappActive
                    ? 'scale-[0.99] ring-4 ring-emerald-500/35 bg-champagne-dark shadow-[0_12px_30px_-4px_rgba(16,185,129,0.4)]'
                    : 'shadow-[0_14px_30px_-8px_rgba(197,160,89,0.6)] hover:bg-champagne-dark'
                } ${isMobileFrame ? 'py-3.5 px-5 text-[12.5px]' : 'py-4 px-8 text-sm sm:text-base'}`}
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>
                  {isWhatsappActive
                    ? 'Redirecionando para o WhatsApp...'
                    : 'Confirmar no WhatsApp Agora'}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              {bookingConfirmed && isInteractive && (
                <p className="mt-3 text-center text-xs font-medium text-emerald-700">
                  Mensagem preparada com seu protocolo e período selecionados.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* FOOTER (30% Deep Pine + Unambiguous Auge Soluções Digitais Credit) */}
        <footer className={`bg-pine text-alabaster border-t border-alabaster/10 ${isMobileFrame ? 'py-7' : 'py-12'}`}>
          <div className={containerClass}>
            <div
              className={`flex ${
                isMobileFrame
                  ? 'flex-col gap-5'
                  : 'flex-col sm:flex-row sm:items-center sm:justify-between gap-6'
              } pb-6 border-b border-alabaster/12`}
            >
              <div>
                <div className="font-serif text-xl font-semibold tracking-[0.18em] text-alabaster">
                  LUMIÈRE
                </div>
                <p className="mt-1 text-xs text-alabaster/70">
                  Odontologia Estética &amp; Harmonização Orofacial (Marca Fictícia Demonstrativa)
                </p>
                <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-alabaster/65">
                  <MapPin className="h-3.5 w-3.5 text-champagne" />
                  <span>Alameda Jardins, 420 • Atendimento Privativo sob Hora Marcada</span>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-2">
                <AugeLogo variant="inline" tone="light" size={26} />
                <p className="text-xs font-semibold text-champagne">
                  Projeto demonstrativo desenvolvido por Auge Soluções Digitais
                </p>
                <p className="font-mono text-[11px] text-alabaster/70">
                  @augesolucoesdigitais · augesolucoesdigitais.com.br
                </p>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-alabaster/55">
              <span>Arquitetura 60-30-10 • Heurísticas de Nielsen • Mobile-First</span>
              <span>© Auge Soluções Digitais</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

function isFrameModeHighlight(renderContext: ClinicLandingPageProps['renderContext']): boolean {
  return renderContext === 'mobile-frame' || renderContext === 'desktop-frame';
}
