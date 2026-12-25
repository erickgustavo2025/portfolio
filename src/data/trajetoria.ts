export type Ramo = 'formacao' | 'projetos' | 'bolsas';

export interface Marco {
  ramo: Ramo;
  quando: string;
  titulo: string;
  texto: string;
  link?: string;
  /** Traços do gráfico acima e abaixo do ponto. Veja Trajetoria.astro. */
  acima: string[];
  abaixo: string[];
  /** Posição do ponto: 0 é o tronco. */
  pista: 0 | 1 | 2;
  cheio?: boolean;
}

/** Do mais recente para o mais antigo, como em um histórico do Git. */
export const marcos: Marco[] = [
  {
    ramo: 'formacao',
    quando: '2026',
    titulo: 'Técnico em Desenvolvimento de Sistemas',
    texto: 'ETE Advogado José David Gil Rodrigues, 1.200 horas.',
    acima: ['bolsas:2'],
    abaixo: ['formacao:0', 'projetos:1>0', 'bolsas:2'],
    pista: 0,
    cheio: true,
  },
  {
    ramo: 'formacao',
    quando: '2026',
    titulo: 'Formação Acelerada em Programação, DevOps',
    texto: 'FAP e Aponti, 200 horas.',
    acima: ['formacao:0', 'projetos:1', 'bolsas:2'],
    abaixo: ['formacao:0', 'projetos:1', 'bolsas:2'],
    pista: 0,
  },
  {
    ramo: 'projetos',
    quando: 'nov. 2026 até hoje',
    titulo: 'Cadê Meu Rango',
    texto: 'Organização da merenda escolar.',
    acima: ['formacao:0', 'projetos:1', 'bolsas:2'],
    abaixo: ['formacao:0', 'projetos:1', 'bolsas:2'],
    pista: 1,
  },
  {
    ramo: 'projetos',
    quando: 'out. a nov. 2026',
    titulo: 'EstanteGil',
    texto: 'Biblioteca escolar no navegador e no Android.',
    link: '/projetos/estantegil',
    acima: ['formacao:0', 'projetos:1', 'bolsas:2'],
    abaixo: ['formacao:0', 'projetos:1', 'bolsas:2'],
    pista: 1,
  },
  {
    ramo: 'projetos',
    quando: '2026',
    titulo: 'ETE Conectada',
    texto: 'Site da escola e portal de documentos.',
    link: '/projetos/ete-conectada',
    acima: ['formacao:0', 'projetos:1', 'bolsas:2'],
    abaixo: ['formacao:0', 'projetos:1', 'bolsas:2'],
    pista: 1,
  },
  {
    ramo: 'bolsas',
    quando: 'jul. 2026 até hoje',
    titulo: 'Bolsa FACEPE, coordenação da equipe',
    texto: 'Esteira automatizada com RFID para triagem e controle de estoque, no Espaço CRIA.',
    acima: ['formacao:0', 'projetos:1', 'bolsas:2'],
    abaixo: ['formacao:0', 'projetos:1', 'bolsas:1>2'],
    pista: 2,
  },
  {
    ramo: 'projetos',
    quando: 'dez. 2025 a abr. 2026',
    titulo: 'ETE Gamificada',
    texto: 'Missões, rankings e economia virtual para a escola.',
    acima: ['formacao:0', 'projetos:1'],
    abaixo: ['formacao:0', 'projetos:1'],
    pista: 1,
  },
  {
    ramo: 'projetos',
    quando: 'mar. 2025 a dez. 2026',
    titulo: 'JC Montagens',
    texto: 'Site e painel de agendamentos para uma empresa de montagem de móveis.',
    acima: ['formacao:0', 'projetos:1'],
    abaixo: ['formacao:0', 'projetos:1'],
    pista: 1,
  },
  {
    ramo: 'projetos',
    quando: 'fev. 2025 a dez. 2026',
    titulo: 'Intergil',
    texto: 'Plataforma dos jogos escolares.',
    link: '/projetos/intergil',
    acima: ['formacao:0', 'projetos:1'],
    abaixo: ['formacao:0', 'projetos:0>1'],
    pista: 1,
  },
  {
    ramo: 'bolsas',
    quando: 'set. a dez. 2024',
    titulo: 'Bolsa FACEPE, desenvolvimento e IoT',
    texto: 'Estação de monitoramento de chuvas com ESP32, API e painel web.',
    acima: ['formacao:0', 'bolsas:1>0'],
    abaixo: ['formacao:0', 'bolsas:0>1'],
    pista: 1,
  },
];
