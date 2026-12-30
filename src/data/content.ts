/**
 * Conteúdo do site — extraído do documento "SIGA - Gestão de Atendimento"
 * e revisado conforme "Siga-Website_Ajustes".
 * Edite os textos aqui; os componentes apenas os apresentam.
 */
import {
  analyticsOutline,
  barChartOutline,
  businessOutline,
  calendarOutline,
  checkmarkDoneOutline,
  documentTextOutline,
  flashOutline,
  footstepsOutline,
  funnelOutline,
  gitMergeOutline,
  gitNetworkOutline,
  peopleOutline,
  settingsOutline,
  statsChartOutline,
  swapHorizontalOutline,
  ticketOutline,
  timeOutline,
  tvOutline,
  mapOutline,
} from 'ionicons/icons';

import alertas from '../assets/screens/alertas.png';
import chamadaSenhas from '../assets/screens/chamada-senhas.png';
import dashboard from '../assets/screens/dashboard.png';
import fluxoExames from '../assets/screens/fluxo-exames.png';
import gestaoTempo from '../assets/screens/gestao-tempo.png';
import grupos from '../assets/screens/grupos.png';
import painelTv from '../assets/screens/painel-tv.png';
import relatorio from '../assets/screens/relatorio.png';

export type NavItem = { id: string; label: string; children?: NavItem[] };

export const modules: NavItem[] = [
  { id: 'filas', label: 'Gestão de Filas' },
  { id: 'aso', label: 'Gestão de ASO' },
  { id: 'agendamento', label: 'Gestão do Agendamento' },
];

export const nav: NavItem[] = [
  { id: 'topo', label: 'Página inicial' },
  { id: 'quem-somos', label: 'Quem Somos' },
  { id: 'solucao', label: 'Solução' },
  { id: 'modulos', label: 'Módulos', children: modules },
  { id: 'clientes', label: 'Quem já utiliza' },
];

/** Menu "achatado" (submenus no mesmo nível), para celular, rodapé e destaque da seção ativa. */
export const flatNav: NavItem[] = nav.flatMap((n) => n.children ?? [n]);

export const hero = {
  eyebrow: 'Gestão integrada ao SOC',
  title: 'Solução que conecta processos e impulsiona resultados.',
  subtitle:
    'Uma plataforma modular que conecta processos, automatiza atividades e transforma indicadores em resultados.',
  tagline: ['Mais visibilidade', 'Menos esforço', 'Mais controle'],
};

export const about = {
  title: 'Conectar pessoas, processos e sistemas.',
  paragraphs: [
    'O SIGA nasceu com o propósito de simplificar e integrar a gestão operacional de clínicas e empresas de Saúde e Segurança do Trabalho.',
    'Mais do que automatizar tarefas, nossa proposta é conectar pessoas, processos e sistemas, proporcionando maior controle das atividades, padronização dos fluxos e visibilidade gerencial.',
    'Acreditamos que uma operação eficiente começa com processos organizados, informações confiáveis e tecnologia que facilite o dia a dia das equipes. Por isso, valorizamos a gestão orientada por indicadores, permitindo acompanhar o desempenho, identificar oportunidades de melhoria e apoiar decisões estratégicas.',
  ],
  goal: 'Nosso objetivo é impulsionar a eficiência operacional, transformando dados em inteligência de gestão e processos em resultados.',
};

export const solution = {
  title: 'Uma solução modular para a sua operação.',
  lead: 'O SIGA é uma solução modular, desenvolvida para transformar a gestão operacional de clínicas e empresas de Saúde e Segurança do Trabalho.',
  intro: 'Composto por módulos que atendem diferentes necessidades da operação, está estruturado em quatro pilares:',
};

export const pillars = [
  {
    icon: gitNetworkOutline,
    title: 'Processos',
    text: 'Organização e padronização dos fluxos de trabalho, conectando atividades e equipes.',
  },
  {
    icon: settingsOutline,
    title: 'Automação',
    text: 'Redução de atividades manuais e repetitivas, otimizando rotinas e minimizando falhas.',
  },
  {
    icon: statsChartOutline,
    title: 'Gestão por indicadores',
    text: 'Acompanhamento do desempenho por meio de indicadores que apoiam a tomada de decisão.',
  },
  {
    icon: swapHorizontalOutline,
    title: 'Integração com o SOC',
    text: 'Conexão com o sistema SOC, promovendo o intercâmbio de informações e maior fluidez nos processos.',
  },
];

export const lifecycle = [
  { title: 'Recepção emite a senha', text: 'Normal, Preferencial ou Encaixe.' },
  { title: 'Importa a ficha', text: 'Pelo SOC, pelo PDF do ASO ou com preenchimento manual.' },
  { title: 'O sistema monta o roteiro', text: 'Cada exame vai para a fila da sua especialidade.' },
  { title: 'Especialista chama', text: 'Pelo seu cockpit, com sala, prioridade e observações.' },
  { title: 'O painel orienta', text: 'Som, voz, sala e andar levam o paciente ao lugar certo.' },
  { title: 'A gestão acompanha', text: 'Dashboard, metas de tempo e relatórios em tempo real.' },
];

export type Feature = {
  title: string;
  /** Texto corrido (usado quando a aba tem uma descrição em vez de tópicos). */
  description?: string;
  points?: string[];
  image: string;
  /** Rótulo da barra da janela; padrão: o título. */
  screenLabel?: string;
  legend?: { label: string; tone: 'success' | 'warning' | 'danger' | 'neutral' | 'info' }[];
};

/** kind 'panel' exibe o Painel de Chamadas em vez da vitrine de telas. */
export type FeatureGroup = { id: string; label: string; icon: string; kind?: 'panel'; features: Feature[] };

export const queueModule = {
  title: 'Recepção, roteiro, painel de chamadas e gestão.',
  lead: 'Tudo conectado em um único fluxo.',
};

export const featureGroups: FeatureGroup[] = [
  {
    id: 'recepcao',
    label: 'Recepção',
    icon: ticketOutline,
    features: [
      {
        title: 'Chamada de senhas',
        image: chamadaSenhas,
        points: [
          'Senhas Normal e Preferencial emitidas com um clique.',
          'Filtros por tipo, incluindo Encaixe, e busca por nome.',
          'Fila em tempo real com chegada, espera, status, sala e guichê.',
          'Ações: chamar, rechamar, não atendido, importar e imprimir ficha.',
        ],
      },
    ],
  },
  {
    id: 'roteiro',
    label: 'Roteiro',
    icon: mapOutline,
    features: [
      {
        title: 'Roteiro de atendimento',
        screenLabel: 'fluxo de exames',
        image: fluxoExames,
        description:
          'Com base nos exames previstos, o sistema organiza automaticamente o roteiro de atendimento, direcionando cada exame para a fila da sua respectiva especialidade.',
      },
    ],
  },
  {
    id: 'painel',
    label: 'Painel de Chamadas',
    icon: tvOutline,
    kind: 'panel',
    features: [],
  },
  {
    id: 'gestao',
    label: 'Gestão',
    icon: analyticsOutline,
    features: [
      {
        title: 'Dashboard diário',
        image: dashboard,
        points: [
          'Duas visões: Atendimento e Gestão de Produtividade, por dia, período ou mês.',
          'Senhas geradas, em atendimento, aguardando, finalizadas e canceladas.',
          'Por especialidade: atendidos por sala, Aguardando, Disponíveis e botão Grupos.',
          'Ao passar o mouse: atendidos, aguardando, tempo médio e ociosidade por profissional.',
        ],
      },
      {
        title: 'Especialidade por grupo',
        image: grupos,
        points: [
          'Grupos de filtro criados a partir das especialidades existentes, como Triagem Térreo e Primeiro Andar.',
          'Resumo de cada grupo: atendidos, aguardando, disponíveis e tempo médio.',
          'Gráfico por grupo e tabela de atendidos por sala e profissional.',
          'Mesma regra do filtro da fila: o gestor vê o que a sala vê.',
        ],
        legend: [
          { label: 'Aguardando · todos que ainda vão passar pela especialidade', tone: 'warning' },
          { label: 'Disponíveis · os que podem ser chamados agora', tone: 'success' },
        ],
      },
      {
        title: 'Gestão de Produtividade',
        image: gestaoTempo,
        points: [
          'Tempo médio, mínimo e máximo por recepcionista e profissional.',
          'Farol contra a meta de cada especialidade e da recepção.',
          'Filtros por especialidade, grupo e tipo de exame (admissional, demissional, periódico…).',
          'Exporta para Excel os tempos individuais.',
        ],
        legend: [
          { label: 'Dentro da meta', tone: 'success' },
          { label: 'Na tolerância', tone: 'warning' },
          { label: 'Acima da meta', tone: 'danger' },
        ],
      },
      {
        title: 'Alertas de atendimento',
        image: alertas,
        points: [
          'Sino de notificações avisa o administrador em qualquer tela.',
          'Paciente parado na fila além do tempo definido.',
          'Atendimento prolongado na especialidade ou na recepção.',
          'Liga e desliga por tipo, com os minutos ajustados por unidade.',
          '“Ver atendimento” abre o paciente direto na Chamada de Senhas.',
        ],
      },
      {
        title: 'Relatório de atendimentos',
        image: relatorio,
        points: [
          'Filtros por nome, senha, tipo, período, horário e grupos.',
          'Indicadores: total, tempo médio, menor e maior permanência, encaixes.',
          'Tempos fora do normal ficam em destaque.',
          'Exporta Excel, imprime o relatório geral e gera declaração de comparecimento.',
        ],
      },
    ],
  },
];

export const tvPanel = {
  title: 'Painel de Chamadas',
  text: 'Senha, painel e chamada conectados para um atendimento mais ágil e organizado.',
  /** Tela real do painel do sistema. */
  image: painelTv,
  features: [
    'Senha, nome, sala e andar em destaque',
    'Alerta sonoro',
    'Nome falado duas vezes',
    'Pausa de 5 segundos',
    'Rechamada ilimitada',
  ],
};

export const differentials = [
  { title: 'Configuração unificada', text: 'Exames, especialidades, dependências e metas em um só lugar.' },
  { title: 'Recepção integrada', text: 'Senha, ficha e chamada no mesmo lugar, em tempo real.' },
  { title: 'Cadastro sem redigitação', text: 'O nº sequencial traz do SOC funcionário, empresa e exames.' },
  { title: 'Autonomia do especialista', text: 'Entra pelo link e conduz o atendimento sozinho.' },
  { title: 'Um painel para a clínica', text: 'Uma única TV para recepção e especialidades.' },
  { title: 'Gestão por metas', text: 'Farol de tempo por profissional, grupos e multiunidade.' },
];

/** Gestão do Agendamento (módulo 3). */
export const scheduling = {
  eyebrow: 'Gestão do Agendamento',
  /** Frase de impacto em destaque; o complemento vem como texto normal. */
  title: 'Duas visões. Um objetivo.',
  lead: ['Transforme sua agenda em resultados.', 'Sua agenda monitorada. Sua operação mais eficiente.'],
  viewsIntro: 'Com integração ao SOC, permite visualizar:',
  views: [
    {
      icon: peopleOutline,
      title: 'Efetividade da operação',
      text: 'Quanto a equipe consegue ocupar e otimizar a agenda disponível.',
    },
    {
      icon: businessOutline,
      title: 'Efetividade do cliente',
      text: 'Quanto as empresas cumprem os agendamentos realizados.',
    },
  ],
  journeyTitle: 'A jornada do agendamento',
  journey: [
    {
      icon: calendarOutline,
      title: 'Gestão da disponibilidade',
      text: 'Visualize a quantidade de horários disponíveis e a capacidade de atendimento da operação.',
    },
    {
      icon: timeOutline,
      title: 'Gestão dos agendamentos',
      text: 'Acompanhe os horários agendados e a ocupação da agenda, com integração ao SOC.',
    },
    {
      icon: checkmarkDoneOutline,
      title: 'Gestão do comparecimento',
      text: 'Monitore presença, faltas (no-show) e atrasos, identificando oportunidades de melhoria.',
    },
    {
      icon: barChartOutline,
      title: 'Indicadores de efetividade',
      text: 'Avalie a produtividade de quem realiza os agendamentos e o índice de comparecimento das empresas.',
    },
  ],
};

/**
 * "Quem já utiliza". Para incluir um cliente, adicione-o em `clients`
 * (logo opcional: coloque a imagem em public/ e passe o caminho em `logo`).
 */
export const clients: { name: string; logo?: string }[] = [{ name: 'Doctor’s', logo: '/doctors-svg.svg' }];

export const caseStudy = {
  eyebrow: 'Case Doctor’s',
  title: 'Tempo de permanência do paciente dentro da clínica',
  value: 40,
  note: 'Resultado medido após a implantação do SIGA na Doctor’s',
};

/**
 * Depoimentos — a seção só aparece quando houver ao menos um.
 * Ex.: { quote: '…', name: 'Marcela', role: 'Recepção', client: 'Doctor’s', module: 'Gestão de Filas' }
 */
export const testimonials: { quote: string; name: string; role?: string; client: string; module?: string }[] = [];

export const asoMotivators = [
  {
    title: 'Gestão à vista dos prazos e parceiros',
    text: 'Dashboard de ASO’s em aberto, com os casos dentro do prazo ou vencidos conforme o maior prazo dos exames.',
  },
  {
    title: 'Pendências e tratativas',
    text: 'Médicos e equipe registram ocorrências, sinalizam repetições e comunicam a empresa, com histórico integrado ao SOC.',
  },
  {
    title: 'Liberação em lote',
    text: 'Liberação de ASO’s em lote com envio automático por e-mail, em PDF, por conta de e-mail corporativa.',
  },
  {
    title: 'Filtros para gestão da pendência',
    text: 'Localiza exames que precisam seguir para laudo, ligando execução e análise.',
  },
  {
    title: 'Resultados e exames em uma tela',
    text: 'Exames, resultados e repetições juntos, com menos navegação entre telas do SOC.',
  },
];

export const asoResult =
  'Menos cliques e buscas manuais, mais produtividade e priorização. Gestão digital de ponta a ponta.';

export const impact = [
  {
    icon: gitMergeOutline,
    title: 'Integração',
    text: 'Dados, atividades e registros conectados à estrutura do SOC.',
  },
  {
    icon: flashOutline,
    title: 'Eficiência operacional',
    text: 'Menos consultas fragmentadas e processamento em lote.',
  },
  {
    icon: funnelOutline,
    title: 'Controle e priorização',
    text: 'ASOs em aberto, prazos e pendências prioritárias à vista.',
  },
  { icon: footstepsOutline, title: 'Rastreabilidade', text: 'Histórico das tratativas e status até a entrega.' },
  {
    icon: documentTextOutline,
    title: 'Digitalização',
    text: 'Controles em papel trocados por acompanhamento centralizado.',
  },
];

export const clientExperience = {
  title: 'Experiência e valor para o cliente',
  items: [
    'Mais agilidade no encaminhamento do ASO',
    'Envio padronizado por e-mail corporativo',
    'Documento em PDF, sem arquivos compactados',
    'Comunicação mais organizada',
  ],
  closing:
    'Uma solução que traz eficiência ao processo, amplia a capacidade de gestão e proporciona uma entrega mais ágil e confiável ao cliente final.',
};

/**
 * Contato — troque os "xxxx" pelas informações reais.
 * whatsapp: só dígitos com DDI e DDD (ex.: '5511999999999') — ativa o botão flutuante e o card.
 * email: ativa o envio do formulário (abre o e-mail do visitante já preenchido).
 * supportUrl: endereço do sistema de gestão (área de suporte/chamados) usado pelo botão "Suporte".
 */
export const contact = {
  whatsapp: 'xxxx',
  email: 'contato@sigagestaointegrada.com.br',
  supportUrl: 'https://kybera.com.br',
  title: 'Entre em Contato',
  text: 'Estamos sempre disponíveis para ouvir suas ideias, esclarecer dúvidas e encontrar as melhores soluções para a gestão da sua operação.',
  /** Redes do "Siga-nos" — deixe url vazia para mostrar o ícone sem link. */
  social: [
    { network: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/doctorspraiagrande/' },
    { network: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/doctorspraiagrande/' },
    { network: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/doctorspraiagrande/' },
  ],
};

/** Valor ainda não informado (vazio ou "xxxx"). */
export const isPending = (v: string): boolean => !v || /x{3,}/i.test(v);

/** Convite final, antes do rodapé. */
export const invite = {
  eyebrow: 'Gostou do que viu?',
  title: 'Vamos levar o SIGA para a sua operação.',
  text: 'Agende uma demonstração e veja, com os seus próprios fluxos, como reduzir filas, ganhar controle sobre o ASO e a agenda e entregar mais rápido ao seu cliente.',
  primary: 'Agendar demonstração',
  secondary: 'Conversar no WhatsApp',
};
