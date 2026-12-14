import type { ClassShift, ProjectRequirement } from '../types/uml';

export interface ClassTeamInfo {
  id: string;
  name: string;
  description: string;
  problemStatement: string;
  po: string;
  integrantes: string;
  preloadedRequirements?: ProjectRequirement[];
}

export const ACTIVE_SHIFT: ClassShift = 'NOITE';

export const TEAMS_BY_SHIFT: Record<ClassShift, ClassTeamInfo[]> = {
  MANHA: [],
  NOITE: [
    {
      id: 'E1',
      name: 'Sistema de Gestão Pedagógica (STC)',
      description:
        'Sistema web para a gestão pedagógica da rede municipal de ensino de Patos-PB, centralizando o controle de frequência, lançamento de notas e agenda pedagógica para professores e equipes escolares.',
      problemStatement:
        'Dificuldades operacionais de professores da rede municipal no registro diário de frequência, lançamento de notas e organização das atividades pedagógicas em sistemas genéricos.',
      po: 'Gilvandro Alves Martins',
      integrantes:
        'Gilvandro Alves Martins (PO), Taelis Costa de Holanda (Requisitos e UX), Rodrigo da Nóbrega (Requisitos e UX), Thiago Pereira de Sousa (Qualidade e Doc), Erinilson Magno Santos Paulino (Qualidade e Doc)',
      preloadedRequirements: [
        { id: 'req_stc_rf01', code: 'RF01', title: 'Cadastro, consulta e edição de dados de alunos e turmas', kind: 'RF' },
        { id: 'req_stc_rf02', code: 'RF02', title: 'Registro, consulta e edição de frequência por turma e data', kind: 'RF' },
        { id: 'req_stc_rf03', code: 'RF03', title: 'Cadastro de avaliações e lançamento de notas dos alunos', kind: 'RF' },
        { id: 'req_stc_rf04', code: 'RF04', title: 'Dashboard com acesso às principais funcionalidades pedagógicas', kind: 'RF' },
        { id: 'req_stc_rf05', code: 'RF05', title: 'Registro e consulta de atividades na agenda pedagógica', kind: 'RF' },
        { id: 'req_stc_rf06', code: 'RF06', title: 'Cadastro, consulta e edição de dados dos professores', kind: 'RF' },
        { id: 'req_stc_rf07', code: 'RF07', title: 'Consulta dos alunos vinculados a cada turma', kind: 'RF' },
        { id: 'req_stc_rf08', code: 'RF08', title: 'Consulta do histórico de frequência e notas dos alunos', kind: 'RF' },
        { id: 'req_stc_rf10', code: 'RF10', title: 'Gerenciamento de usuários e perfis de acesso', kind: 'RF' },
        { id: 'req_stc_rnf01', code: 'RNF01', title: 'Interface intuitiva e navegação simples', kind: 'RNF' },
        { id: 'req_stc_rnf02', code: 'RNF02', title: 'Restrição de acesso conforme perfil e permissões', kind: 'RNF' },
        { id: 'req_stc_rnf05', code: 'RNF05', title: 'Integridade dos dados acadêmicos sem duplicidades', kind: 'RNF' },
      ],
    },
    {
      id: 'E2',
      name: 'MeuSaldo (Gestão de Gastos Pessoais)',
      description:
        'Aplicação web mobile-first para acompanhamento de receitas e despesas com registro rápido em poucos passos, categorização de gastos e alertas visuais de limite mensal (verde, laranja e vermelho).',
      problemStatement:
        'Dificuldade de organizar e acompanhar receitas e despesas pessoais por meio de anotações manuais ou planilhas, prejudicando a percepção dos gastos no mês.',
      po: 'Thyago Oliveira Diniz',
      integrantes:
        'Thyago Oliveira Diniz (PO / Fullstack), Arthur Henrique Alexandre Bezerra (Qualidade e Doc), Weverton Mamede Leite (Requisitos e UX), Ana Luiza Pereira Tenorio (Requisitos e UX / Frontend), Damião da Silva (Qualidade e Doc / Backend)',
      preloadedRequirements: [
        { id: 'req_ms_rf01', code: 'RF01', title: 'Criação de conta e login individual', kind: 'RF' },
        { id: 'req_ms_rf02', code: 'RF02', title: 'Registro de despesa com valor, descrição, categoria e data', kind: 'RF' },
        { id: 'req_ms_rf03', code: 'RF03', title: 'Registro de receita com valor, descrição e data', kind: 'RF' },
        { id: 'req_ms_rf04', code: 'RF04', title: 'Edição e exclusão de receitas e despesas', kind: 'RF' },
        { id: 'req_ms_rf06', code: 'RF06', title: 'Categorias predefinidas de despesas', kind: 'RF' },
        { id: 'req_ms_rf07', code: 'RF07', title: 'Resumo financeiro com receitas, despesas e saldo do período', kind: 'RF' },
        { id: 'req_ms_rf08', code: 'RF08', title: 'Distribuição dos gastos por categoria', kind: 'RF' },
        { id: 'req_ms_rf09', code: 'RF09', title: 'Filtros no histórico por período, categoria e tipo', kind: 'RF' },
        { id: 'req_ms_rf10', code: 'RF10', title: 'Limite mensal de gastos com alertas (verde, laranja, vermelho)', kind: 'RF' },
        { id: 'req_ms_rnf01', code: 'RNF01', title: 'Interface simples e intuitiva sem treinamento', kind: 'RNF' },
        { id: 'req_ms_rnf02', code: 'RNF02', title: 'Registro de movimentação em até 3 passos', kind: 'RNF' },
        { id: 'req_ms_rnf03', code: 'RNF03', title: 'Responsividade focada no uso em celulares', kind: 'RNF' },
        { id: 'req_ms_rnf04', code: 'RNF04', title: 'Armazenamento seguro de senhas e isolamento por usuário', kind: 'RNF' },
      ],
    },
  ],
};

export function getTeamsForShift(shift: ClassShift): ClassTeamInfo[] {
  return TEAMS_BY_SHIFT[shift];
}
