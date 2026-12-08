/**
 * Conteúdo do site — extraído do documento "SIGA - Gestão de Atendimento".
 * Edite os textos aqui; os componentes apenas os apresentam.
 */
import {
  analyticsOutline,
  documentTextOutline,
  flashOutline,
  footstepsOutline,
  funnelOutline,
  gitMergeOutline,
  gitNetworkOutline,
  medkitOutline,
  micOutline,
  peopleOutline,
  pulseOutline,
  statsChartOutline,
  ticketOutline,
  timeOutline,
} from 'ionicons/icons';

import acessoFilas from '../assets/screens/acesso-filas.png';
import alertas from '../assets/screens/alertas.png';
import chamadaSenhas from '../assets/screens/chamada-senhas.png';
import cockpit from '../assets/screens/cockpit.png';
import dashboard from '../assets/screens/dashboard.png';
import ficha from '../assets/screens/ficha.png';
import fluxoExames from '../assets/screens/fluxo-exames.png';
import gestaoTempo from '../assets/screens/gestao-tempo.png';
import grupos from '../assets/screens/grupos.png';
import mapa from '../assets/screens/mapa.png';
import painelTv from '../assets/screens/painel-tv.png';
import relatorio from '../assets/screens/relatorio.png';

export type NavItem = { id: string; label: string };

export const nav: NavItem[] = [
  { id: 'solucao', label: 'Solução' },
  { id: 'filas', label: 'Gestão de Filas' },
  { id: 'resultados', label: 'Resultados' },
  { id: 'aso', label: 'Gestão de ASO' },
];

export const hero = {
  eyebrow: 'Gestão integrada ao SOC',
  title: 'Da senha ao último exame, cada etapa visível, registrada e mensurável.',
  subtitle: 'Gestão de filas e gestão do ASO em uma única plataforma, integrada ao SOC.',
  tagline: ['Mais visibilidade', 'Menos esforço', 'Mais controle'],
};

export const pillars = [
  {
    icon: gitNetworkOutline,
    title: 'Integrado ao SOC',
    text: 'Ficha e roteiro de exames sem redigitação.',
  },
  {
    icon: pulseOutline,
    title: 'Em tempo real',
    text: 'Recepção e especialistas sabem onde está cada paciente.',
  },
  {
    icon: statsChartOutline,
    title: 'Dados para gestão',
    text: 'Tempos, metas, produtividade e ociosidade por sala e profissional.',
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
  points: string[];
  image: string;
  legend?: { label: string; tone: 'success' | 'warning' | 'danger' | 'neutral' | 'info' }[];
};

export type FeatureGroup = { id: string; label: string; icon: string; features: Feature[] };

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
      {
        title: 'Três formas de preencher a ficha',
        image: ficha,
        points: [
          'Busca no SOC: digite o nº sequencial e funcionário, empresa e exames chegam prontos, sem redigitação.',
          'PDF do ASO: importe o PDF e o sistema lê e preenche os campos sozinho.',
          'Manual: campos organizados por funcionário, empresa e ASO, mesmo sem integração.',
        ],
      },
      {
        title: 'Mapa do atendimento',
        image: mapa,
        points: [
          'Um clique no nome do paciente mostra toda a jornada dele na clínica.',
          'Ficha, chegada e código da empresa no topo.',
          'Cada sala de destino com o seu status. A sala é definida quando o profissional chama o paciente.',
        ],
        legend: [
          { label: 'Finalizado', tone: 'success' },
          { label: 'Em atendimento', tone: 'warning' },
          { label: 'Aguardando', tone: 'neutral' },
        ],
      },
    ],
  },
  {
    id: 'especialidades',
    label: 'Especialidades',
    icon: medkitOutline,
    features: [
      {
        title: 'Fluxo de exames',
        image: fluxoExames,
        points: [
          'Cada exame fica ligado à especialidade que o realiza.',
          'Os exames da ficha montam sozinhos o roteiro do paciente.',
          'Meta de tempo e tolerância definidas por especialidade, na mesma tela.',
          'Especialidade vinculada e dependência: uma etapa pode finalizar junto com outra ou só ser liberada após a conclusão da especialidade de que depende.',
          'Cadastro em massa: exames importados por planilha modelo, além do cadastro direto na tela.',
        ],
      },
      {
        title: 'Acesso às filas',
        image: acessoFilas,
        points: [
          'O profissional escolhe a especialidade e entra na fila de pacientes.',
          'Vê só o que tem permissão para acessar.',
          'Link personalizado abre direto na fila dele: menos cliques, nenhum acesso indevido.',
        ],
      },
      {
        title: 'Cockpit do especialista',
        image: cockpit,
        points: [
          'Tudo em uma tela: profissional, sala, grupo de especialidades e total do dia.',
          'Filtro por grupo: grupos criados a partir das especialidades existentes.',
          'Ações em um clique: chamar, chamar novamente, não atendido e finalizar.',
          'Atendimento bloqueado sinalizado enquanto outra etapa não termina.',
        ],
      },
    ],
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
          'Duas visões: Atendimento e Gestão de Tempo, por dia, período ou mês.',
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
        title: 'Gestão de Tempo',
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
  image: painelTv,
  features: [
    'Senha, nome, sala e andar em destaque',
    'Alerta sonoro',
    'Nome falado duas vezes',
    'Pausa de 5 segundos',
    'Rechamada ilimitada',
  ],
  /** Chamadas de demonstração exibidas no painel animado (dados fictícios). */
  demoCalls: [
    { senha: 'N109', nome: 'Paciente A', sala: 'Sala 1', andar: 'Térreo' },
    { senha: 'P042', nome: 'Paciente B', sala: 'Audiometria', andar: '1º andar' },
    { senha: 'N110', nome: 'Paciente C', sala: 'Laboratório', andar: 'Térreo' },
    { senha: 'E007', nome: 'Paciente D', sala: 'Clínico 2', andar: '1º andar' },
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

export const caseStudy = {
  eyebrow: 'Case Doctor’s',
  title: 'Tempo de permanência do paciente dentro da clínica',
  value: 40,
  note: 'Resultado medido após a implantação do SIGA na Doctor’s',
};

export const roadmap = [
  {
    icon: timeOutline,
    title: 'Hora de agendamento do SOC na fila',
    text: 'O horário na agenda do SOC passa a definir a prioridade e a ordem de atendimento.',
  },
  {
    icon: peopleOutline,
    title: 'Nome social',
    text: 'Na ficha e no painel, para um atendimento mais respeitoso e inclusivo.',
  },
  {
    icon: micOutline,
    title: 'Chamada personalizável',
    text: 'Voz do painel ligada ou desligada, com opção de voz masculina ou feminina.',
  },
];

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
 * supportUrl: endereço do sistema de gestão (área de suporte/chamados) usado pelo botão "Login".
 */
export const contact = {
  whatsapp: 'xxxx',
  phone: 'xxxx',
  email: 'xxxx',
  address: ['Unidade Praia Grande', 'Av. São Paulo, 707 - Guilhermina', 'CEP: 11701-665'],
  supportUrl: 'https://kybera.com.br',
  title: 'Entre em Contato',
  text: 'Estamos sempre disponíveis para ouvir suas ideias, esclarecer dúvidas e encontrar as melhores soluções para a gestão do seu atendimento.',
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
  text: 'Agende uma demonstração e veja, com os seus próprios fluxos, como reduzir filas, ganhar controle sobre o ASO e entregar mais rápido ao seu cliente.',
  primary: 'Agendar demonstração',
  secondary: 'Conversar no WhatsApp',
};
