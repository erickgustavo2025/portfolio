import type { ImageMetadata } from 'astro';
import eteSite from '../assets/telas/ete-site.jpg';
import eteAluno from '../assets/telas/ete-aluno.jpg';
import eteDeclaracao from '../assets/telas/ete-declaracao.jpg';
import eteVerificar from '../assets/telas/ete-verificar.jpg';
import eteSecretaria from '../assets/telas/ete-secretaria.jpg';
import estanteCatalogo from '../assets/telas/estante-catalogo.jpg';
import estanteLivro from '../assets/telas/estante-livro.jpg';
import estanteAtendimento from '../assets/telas/estante-atendimento.jpg';
import estanteRetirada from '../assets/telas/estante-retirada.jpg';
import estanteDevolucao from '../assets/telas/estante-devolucao.jpg';
import intergilInicio from '../assets/telas/intergil-inicio.jpg';
import intergilInscricao from '../assets/telas/intergil-inscricao.jpg';
import intergilRanking from '../assets/telas/intergil-ranking.jpg';
import intergilExtrato from '../assets/telas/intergil-extrato.jpg';
import intergilPunicoes from '../assets/telas/intergil-punicoes.jpg';

export interface Passo {
  titulo: string;
  texto: string;
  imagem: ImageMetadata;
  alt: string;
}

export interface Projeto {
  slug: string;
  nome: string;
  resumo: string;
  capa: ImageMetadata;
  capaAlt: string;
  quando: string;
  publico: string;
  papel: string;
  parceria?: string;
  tecnologias: string[];
  links: { texto: string; url: string }[];
  desafio: string;
  feito: string[];
  passos: Passo[];
  resultado: {
    titulo: string;
    texto: string;
    tabela?: { colunas: string[]; linhas: { alunos: string; medidas: [antes: string, depois: string][] }[]; nota: string; fonte: { texto: string; url: string } };
  };
}

export const projetos: Projeto[] = [
  {
    slug: 'ete-conectada',
    nome: 'ETE Conectada',
    resumo: 'O site da escola e o portal onde o aluno gera a própria declaração de vínculo.',
    capa: eteSite,
    capaAlt: 'Página inicial do site da ETE Conectada, com foto da escola e botão para acessar o portal',
    quando: '2026',
    publico: 'Alunos, secretaria e quem recebe o documento',
    papel: 'Site, portal e infraestrutura',
    parceria: 'Tacyo Henrique',
    tecnologias: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker', 'GitHub Actions'],
    links: [
      { texto: 'Abrir o site', url: 'https://www2.etegilrodrigues.com.br/' },
      { texto: 'Ver o código', url: 'https://github.com/erickgustavo2025/ETE-CONECTADA' },
    ],
    desafio:
      'Uma declaração no papel passa pela secretaria: alguém confere a matrícula, imprime, assina e entrega. O portal faz esse caminho sozinho, sem deixar de conferir a matrícula, e quem recebe o documento consegue checar se ele é válido.',
    feito: [
      'Site da escola, com cursos, projetos e fotos que a própria secretaria edita.',
      'Telas do portal: login, senhas, turmas e o painel da secretaria.',
      'Imagens Docker, testes automáticos no GitHub Actions, monitoramento e teste de carga.',
    ],
    passos: [
      {
        titulo: 'A escola se apresenta',
        texto: 'Cursos, espaços, projetos e o acesso ao portal.',
        imagem: eteSite,
        alt: 'Página inicial do site, com foto da escola e o botão Acessar portal',
      },
      {
        titulo: 'O aluno entra no portal',
        texto: 'O primeiro acesso confere os dados com o registro da escola.',
        imagem: eteAluno,
        alt: 'Início do portal, com o nome de uma aluna fictícia e o botão Abrir serviços',
      },
      {
        titulo: 'Gera a declaração',
        texto: 'O documento sai em PDF, para abrir ou baixar na hora.',
        imagem: eteDeclaracao,
        alt: 'Tela Declaração de vínculo, com os dados da aluna fictícia e o botão Gerar declaração',
      },
      {
        titulo: 'Quem recebe confere',
        texto: 'O QR Code abre uma consulta pública que esconde os dados pessoais.',
        imagem: eteVerificar,
        alt: 'Tela Verificar declaração, com o aviso de declaração válida e o nome parcialmente oculto',
      },
      {
        titulo: 'A secretaria acompanha',
        texto: 'Matrículas, turmas, declarações e o que precisa de atenção no dia.',
        imagem: eteSecretaria,
        alt: 'Painel da secretaria, com busca de aluno e os avisos do dia',
      },
    ],
    resultado: {
      titulo: 'Se a escola inteira pedir junto',
      texto:
        'No teste de carga, parte dos alunos recebia erro quando muitos pediam a declaração ao mesmo tempo. A causa era a espera por uma conexão com o banco. Corrigi a fila e medi de novo.',
      tabela: {
        colunas: ['Alunos juntos', 'Erros', 'Metade esperou até'],
        linhas: [
          { alunos: '40', medidas: [['18', '0'], ['9 s', '4 s']] },
          { alunos: '200', medidas: [['111', '0'], ['1 min 16 s', '18 s']] },
          { alunos: '811', medidas: [['1.307', '1'], ['11 min 20 s', '4 min 5 s']] },
        ],
        nota: 'Uma execução de cada caso, com alunos fictícios, nas máquinas do GitHub e com o banco ao lado do portal. Conta erros ao emitir ou abrir o PDF.',
        fonte: {
          texto: 'Medição completa no GitHub',
          url: 'https://github.com/erickgustavo2025/ETE-CONECTADA/pull/166',
        },
      },
    },
  },
  {
    slug: 'estantegil',
    nome: 'EstanteGil',
    resumo: 'Biblioteca escolar no navegador e no Android, com reserva e empréstimo por QR Code.',
    capa: estanteCatalogo,
    capaAlt: 'Catálogo do EstanteGil, com destaque para o livro Dom Casmurro',
    quando: '2026',
    publico: 'Alunos, monitoria e biblioteca',
    papel: 'Interface, API e aplicativo',
    tecnologias: ['React', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'Capacitor', 'Docker'],
    links: [{ texto: 'Ver o código', url: 'https://github.com/erickgustavo2025/estantegil' }],
    desafio:
      'Saber quem está com cada livro sem depender de caderno, e sem deixar o sistema dar como entregue um livro que ainda está na prateleira.',
    feito: [
      'Catálogo, reserva, estante do aluno e mural de avisos.',
      'Atendimento da equipe: retirada, devolução, exemplares e contas.',
      'API em Java, com permissões conferidas no servidor, e o aplicativo para Android.',
    ],
    passos: [
      {
        titulo: 'O aluno escolhe',
        texto: 'Busca por título, autor ou categoria, com indicação da monitoria.',
        imagem: estanteCatalogo,
        alt: 'Catálogo com a escolha da monitoria e o campo de busca',
      },
      {
        titulo: 'Reserva um exemplar',
        texto: 'A reserva gera um código e um QR Code para apresentar na biblioteca.',
        imagem: estanteLivro,
        alt: 'Detalhes do livro Dom Casmurro, com o botão Reservar livro',
      },
      {
        titulo: 'A equipe localiza',
        texto: 'Pela câmera ou digitando o código da reserva.',
        imagem: estanteAtendimento,
        alt: 'Tela de atendimento, com o botão Escanear QR code e a lista de retiradas',
      },
      {
        titulo: 'Confirma a entrega',
        texto: 'Ler o QR Code não entrega nada sozinho: uma pessoa confirma, com o livro na mão.',
        imagem: estanteRetirada,
        alt: 'Janela Conferir retirada, com o nome da leitora fictícia e o botão Confirmar retirada',
      },
      {
        titulo: 'Recebe de volta',
        texto: 'O livro volta para o acervo, ou sai de circulação se estiver danificado.',
        imagem: estanteDevolucao,
        alt: 'Janela Conferir devolução, com a opção de marcar o exemplar como danificado',
      },
    ],
    resultado: {
      titulo: 'Um protótipo que se testa sozinho',
      texto:
        'É um projeto acadêmico, com acervo e leitores fictícios. A cada mudança, 66 testes conferem as regras da API e outros 34 repetem o caminho do aluno e da equipe no navegador, em tela de computador e de celular.',
    },
  },
  {
    slug: 'intergil',
    nome: 'Intergil',
    resumo: 'Inscrição, pontuação e classificação dos jogos escolares no mesmo lugar.',
    capa: intergilInicio,
    capaAlt: 'Página inicial do Intergil 2026, com ilustração inspirada no movimento armorial',
    quando: '2025 a 2026',
    publico: 'Alunos, monitoria e gestão dos jogos',
    papel: 'Participação: punições e pódio',
    parceria: 'Tacyo Henrique',
    tecnologias: ['React', 'Node.js', 'Express', 'MongoDB', 'Docker'],
    links: [],
    desafio:
      'Em jogos entre turmas, um ponto sem explicação vira discussão. A plataforma precisava mostrar de onde veio cada um, inclusive os que foram descontados.',
    feito: [
      'Área de punições da gestão, das regras de cada nível até a tela, com testes de ponta a ponta.',
      'Ajuste do pódio para a mesma sala poder ocupar mais de uma colocação.',
      'A plataforma é um projeto de Tacyo Henrique, com a minha participação.',
    ],
    passos: [
      {
        titulo: 'Cada edição tem um visual',
        texto: 'Em 2026, o tema foi o movimento armorial.',
        imagem: intergilInicio,
        alt: 'Página inicial com o nome Armoriar, bandeirinhas e um animal ilustrado entre cactos',
      },
      {
        titulo: 'O aluno se inscreve',
        texto: 'As vagas aparecem em tempo real, com o limite de modalidades por pessoa.',
        imagem: intergilInscricao,
        alt: 'Tela Inscrição nos jogos, com modalidades e vagas restantes',
      },
      {
        titulo: 'A classificação fica aberta',
        texto: 'Todas as salas, com a pontuação de cada uma.',
        imagem: intergilRanking,
        alt: 'Ranking geral das salas, com escudos e pontos',
      },
      {
        titulo: 'Cada ponto tem origem',
        texto: 'O extrato lista o que a sala ganhou e o que perdeu.',
        imagem: intergilExtrato,
        alt: 'Extrato de pontuação de uma sala, com a lista de lançamentos',
      },
      {
        titulo: 'A gestão aplica punições',
        texto: 'Quatro níveis, com valores ajustáveis e espaço para descrever o motivo.',
        imagem: intergilPunicoes,
        alt: 'Tela Punições da gestão, com os níveis leve, moderada, grave e gravíssima',
      },
    ],
    resultado: {
      titulo: 'O desconto também aparece',
      texto:
        'A punição entra no mesmo extrato que os pontos ganhos. A sala vê quanto perdeu e de onde veio o desconto, sem precisar perguntar à organização.',
    },
  },
];

export const outros = [
  {
    nome: 'JC Montagens',
    quando: '2025 a 2026',
    texto: 'Site e painel de agendamentos para uma empresa de montagem de móveis.',
    tecnologias: 'Next.js, TypeScript e PostgreSQL',
    parceria: true,
  },
  {
    nome: 'Cadê Meu Rango',
    quando: '2026, em andamento',
    texto: 'Merenda escolar com cardápio, previsão de refeições e a ordem das turmas.',
    tecnologias: 'NestJS, PostgreSQL e Flutter',
    parceria: true,
  },
  {
    nome: 'ETE Gamificada',
    quando: '2025 a 2026',
    texto: 'Missões, rankings e uma economia virtual para engajar os alunos.',
    tecnologias: 'React, Node.js e MongoDB',
    parceria: true,
  },
];
