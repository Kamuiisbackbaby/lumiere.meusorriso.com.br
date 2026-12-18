import heroClinicImg from '../assets/images/hero-clinic.jpg';
import procLentesImg from '../assets/images/proc-lentes.jpg';
import procHofImg from '../assets/images/proc-hof.jpg';
import procClareamentoImg from '../assets/images/proc-clareamento.jpg';
import clinicExperienceImg from '../assets/images/clinic-experience.jpg';

export {
  heroClinicImg,
  procLentesImg,
  procHofImg,
  procClareamentoImg,
  clinicExperienceImg,
};

export interface ProcedureItem {
  id: 'lentes' | 'hof' | 'clareamento';
  title: string;
  shortTitle: string;
  duration: string;
  tag: string;
  description: string;
  benefit: string;
  image: string;
  imageAlt: string;
}

export const PROCEDURES: ProcedureItem[] = [
  {
    id: 'lentes',
    title: 'Lentes em Porcelana & Resina',
    shortTitle: 'Lentes em Porcelana',
    duration: '2 sessões • Escaneamento 3D',
    tag: 'Naturalidade Sob Medida',
    description:
      'Lâminas ultrafinas esculpidas com textura e translucidez naturais para harmonizar o sorriso preservando a estrutura dental.',
    benefit: 'Simulação em boca antes do definitivo',
    image: procLentesImg,
    imageAlt: 'Paciente com sorriso natural de lentes em porcelana ultrafina',
  },
  {
    id: 'hof',
    title: 'Harmonização Orofacial',
    shortTitle: 'Harmonização Orofacial',
    duration: '45 min • Retorno imediato',
    tag: 'Equilíbrio & Leveza',
    description:
      'Bioestimuladores e pontos estruturais de sustentação facial planejados para realçar sua beleza sem alterar sua expressão.',
    benefit: 'Protocolo gentil e resultado progressivo',
    image: procHofImg,
    imageAlt: 'Retrato editorial de perfil destacando contorno facial equilibrado',
  },
  {
    id: 'clareamento',
    title: 'Clareamento a Laser',
    shortTitle: 'Clareamento a Laser',
    duration: '60 min • Zero sensibilidade',
    tag: 'Luminosidade Imediata',
    description:
      'Dessensibilização prévia combinada a protocolo fotoativado controlado para devolver brilho uniforme já na primeira visita.',
    benefit: 'Conforto clínico do início ao fim',
    image: procClareamentoImg,
    imageAlt: 'Close-up de sorriso luminoso e saudável em iluminação alabastro',
  },
];

export interface SchedulerOption {
  id: string;
  label: string;
  messageName: string;
}

export const SCHEDULER_PROCEDURES: SchedulerOption[] = [
  { id: 'lentes', label: 'Lentes em Porcelana', messageName: 'Lentes em Porcelana & Resina' },
  { id: 'hof', label: 'Harmonização Orofacial', messageName: 'Harmonização Orofacial' },
  { id: 'clareamento', label: 'Clareamento a Laser', messageName: 'Clareamento a Laser' },
  { id: 'avaliacao', label: 'Avaliação Personalizada', messageName: 'Avaliação Personalizada Completa' },
];

export const SCHEDULER_PERIODS: string[] = [
  'Manhã (08h–12h)',
  'Tarde (13h–18h)',
  'Sábado Manhã',
];

export interface DifferentialItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    id: 'scan-3d',
    number: '01',
    title: 'Escaneamento 3D & Test-Drive do Sorriso',
    description:
      'Substituímos moldagens desconfortáveis por leitura óptica digital, permitindo que você aprove o desenho do sorriso antes de iniciar.',
  },
  {
    id: 'privativo',
    number: '02',
    title: 'Atendimento Privativo & Sem Pressa',
    description:
      'Recepção reservada, horários pontuais e escuta clínica dedicada para planejar cada detalhe com tranquilidade e transparência.',
  },
  {
    id: 'integrado',
    number: '03',
    title: 'Odontologia & Face em Unidade',
    description:
      'Equipe multidisciplinar alinhando proporções dentárias, lábios e contorno facial em um único plano estético integrado.',
  },
];

export interface ResultCaseItem {
  id: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  image: string;
  summary: string;
}

export const RESULTS_CASES: ResultCaseItem[] = [
  {
    id: 'case-1',
    title: 'Lentes Ultrafinas + Contorno Incisal',
    subtitle: 'Caso Ilustrativo 01 • 8 Elementos Superiores',
    durationLabel: 'Finalizado em 10 dias',
    image: procLentesImg,
    summary:
      'Correção sutil de bordas irregulares e recuperação da luminosidade mantendo a textura natural do esmalte.',
  },
  {
    id: 'case-2',
    title: 'Equilíbrio Facial + Luminosidade Dental',
    subtitle: 'Caso Ilustrativo 02 • Protocolo Integrado',
    durationLabel: '2 visitas programadas',
    image: procHofImg,
    summary:
      'Sustentação delicada de terço médio e linha mandibular associada a clareamento assistido sem sensibilidade.',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  procedure: string;
  quote: string;
  rating: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Camila R.',
    procedure: 'Lentes em Porcelana',
    quote:
      'Fui ouvida desde o primeiro minuto. O test-drive me deu total segurança porque ficou exatamente natural como eu desejava.',
    rating: '5.0',
  },
  {
    id: 't2',
    name: 'Henrique M.',
    procedure: 'Clareamento + Avaliação',
    quote:
      'Agendei pelo WhatsApp em menos de um minuto, não esperei na recepção e não senti nenhuma sensibilidade durante a sessão.',
    rating: '5.0',
  },
  {
    id: 't3',
    name: 'Beatriz S.',
    procedure: 'Harmonização Orofacial',
    quote:
      'Ambiente sereno que não parece um consultório comum. Meus traços ficaram descansados e harmônicos, sem exageros.',
    rating: '5.0',
  },
];

export interface NielsenAnnotation {
  section: string;
  heuristic: string;
  detail: string;
}

export const NIELSEN_ANNOTATIONS: Record<string, NielsenAnnotation> = {
  hero: {
    section: 'Hero',
    heuristic: 'Visibilidade & Linguagem Humana',
    detail: 'Barra de progresso no topo, status da agenda ao vivo e copy focado no desejo do paciente.',
  },
  procedures: {
    section: 'Procedimentos',
    heuristic: 'Reconhecimento em vez de Memorização',
    detail: 'Cards escaneáveis com foto, tempo médio visível e seleção direta para avaliação.',
  },
  differentials: {
    section: 'Experiência 30%',
    heuristic: 'Estética Minimalista & Contraste 60-30-10',
    detail: 'Bloco estrutural em #1A2421 elevando autoridade sem poluição visual.',
  },
  scheduler: {
    section: 'Pré-Agendamento',
    heuristic: 'Prevenção de Erros & Consistência',
    detail: 'Seleção guiada em 2 cliques gera mensagem pronta para o WhatsApp sem formulários longos.',
  },
};

export function buildWhatsappMessage(procedureId: string, period: string): string {
  const proc =
    SCHEDULER_PROCEDURES.find((item) => item.id === procedureId)?.messageName ??
    'Avaliação Personalizada Completa';
  return `Olá! Gostaria de agendar minha ${proc} na Clínica Lumière no período: ${period}.`;
}
