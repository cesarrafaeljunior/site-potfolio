import { Project } from '../../types/typesProject';

export const PROJECTS_LABS: Project[] = [
  {
    id: 'break-bricks-game',
    slug: 'break-bricks-game',
    title: 'Break Bricks Game',
    subtitle: 'Jogo arcade 2D desenvolvido com HTML5 Canvas',
    category: 'lab',

    shortDescription:
      'Jogo arcade inspirado no clássico Breakout, desenvolvido sem frameworks, explorando renderização com Canvas, movimentação, colisões, controle por teclado e gerenciamento do estado do jogo.',

    description: [
      'Break Bricks Game é um projeto de desenvolvimento de jogos para navegador, inspirado na mecânica clássica de destruir blocos utilizando uma bola e uma plataforma controlada pelo jogador.',
      'Desenvolvido com TypeScript, HTML5 Canvas e CSS, o projeto implementa a lógica de movimentação, detecção de colisões, pontuação, vidas, controle de partida e configuração da quantidade de blocos.',
      'O objetivo foi explorar conceitos fundamentais de programação de jogos e manipulação gráfica diretamente no navegador, sem depender de uma game engine ou framework de interface.',
    ],

    featured: false,

    coverImage: '/assets/images/projects/break-bricks/iniciar.png',
    coverImageAlt: 'Interface do Break Bricks Game com campo de jogo, blocos, bola e controles.',

    technologies: ['TypeScript', 'HTML5', 'CSS3', 'Canvas API', 'Webpack', 'Game Loop'],

    links: {
      github: 'https://github.com/cesarrafaeljunior/break-bricks-game',
      caseStudy: '/projects/break-bricks-game',
    },

    sourceVisibility: 'public',
    detailPage: true,

    context: [
      'O projeto foi desenvolvido como um laboratório de programação de jogos, com o objetivo de compreender como elementos gráficos, movimentação e regras de interação podem ser implementados diretamente no navegador.',
      'A proposta foi construir um jogo arcade funcional, utilizando recursos nativos da plataforma web e organizando a lógica em módulos responsáveis pelos diferentes elementos da partida.',
    ],

    problem: [
      'Desenvolver um jogo 2D exige coordenar continuamente a atualização dos objetos, a resposta aos comandos do jogador, as colisões e as condições de vitória ou derrota.',
      'O principal desafio foi implementar essas mecânicas sem uma game engine, controlando diretamente a renderização e o comportamento dos objetos dentro de um Canvas.',
    ],

    role: [
      'Desenvolvi a estrutura e a lógica do jogo, incluindo o gerenciamento da partida, a movimentação da bola, o controle da plataforma e a distribuição dos blocos no cenário.',
      'Implementei as regras de colisão, pontuação, vidas e condições de encerramento, além dos controles para iniciar, pausar, retomar e reiniciar a partida.',
      'Organizei o código em módulos e classes responsáveis por elementos específicos do jogo, utilizando TypeScript para estruturar os objetos e seus comportamentos.',
    ],

    technicalChallenges: [
      'Renderização de elementos gráficos utilizando HTML5 Canvas.',
      'Implementação de um game loop com requestAnimationFrame.',
      'Controle de movimentação por eventos de teclado.',
      'Detecção de colisões entre bola, paredes, plataforma e blocos.',
      'Cálculo de direção e velocidade da bola após colisões.',
      'Gerenciamento dos estados de início, pausa, vitória e derrota.',
      'Controle de pontuação, recorde da sessão e quantidade de vidas.',
      'Distribuição e gerenciamento de blocos em uma estrutura bidimensional.',
      'Ajuste dinâmico da quantidade de blocos disponíveis na partida.',
      'Separação de responsabilidades entre os componentes do jogo.',
    ],

    architecture: [
      'A implementação utiliza HTML5 Canvas como superfície de renderização, com um ciclo de atualização baseado em requestAnimationFrame.',
      'A lógica foi separada em classes e módulos responsáveis pela bola, plataforma, blocos, entrada do teclado, Canvas e apresentação de mensagens.',
      'O módulo principal coordena a execução da partida e seus estados, enquanto os demais módulos encapsulam comportamentos específicos, como movimentação e detecção de colisões.',
    ],

    decisions: [
      'Utilizar recursos nativos do navegador, sem adotar uma game engine.',
      'Separar a lógica dos principais elementos do jogo em módulos TypeScript.',
      'Utilizar requestAnimationFrame para organizar o ciclo de renderização.',
      'Representar os blocos por meio de uma estrutura bidimensional.',
      'Centralizar o gerenciamento do estado da partida para coordenar início, pausa, reinício e encerramento.',
      'Permitir que o jogador altere a quantidade de blocos para experimentar diferentes configurações de partida.',
    ],

    learnings: [
      'O desenvolvimento proporcionou experiência prática com renderização gráfica no navegador, movimentação de objetos e implementação de regras de colisão.',
      'Também permitiu aprofundar conceitos de lógica de programação, gerenciamento de estados e organização de código orientado a objetos utilizando TypeScript.',
      'O projeto demonstrou como construir mecânicas interativas de um jogo utilizando apenas tecnologias web, sem depender de frameworks ou engines especializadas.',
    ],

    gallery: [
      {
        src: '/assets/images/projects/break-bricks/iniciar.png',
        alt: 'Interface do Break Bricks Game mostrando o campo de jogo e seus controles.',
        caption: 'Campo de jogo, indicadores de pontuação, vidas e controles da partida.',
      },
      {
        src: '/assets/images/projects/break-bricks/muitos_inimigos.png',
        alt: 'Partida do Break Bricks Game com maior quantidade de blocos no cenário.',
        caption: 'Configuração com maior quantidade de blocos, permitindo variar o desafio.',
      },
      {
        src: '/assets/images/projects/break-bricks/game_over.png',
        alt: 'Mensagem de derrota exibida sobre o cenário do Break Bricks Game.',
        caption: 'Feedback visual de derrota e opção de reiniciar a partida.',
      },
    ],
  },

  {
    id: 'local-ai-stack',
    slug: 'local-ai-stack',
    title: 'Local AI Stack',
    subtitle: 'Infraestrutura local para execução e gerenciamento de modelos de IA',
    category: 'lab',

    shortDescription:
      'Ambiente self-hosted de inteligência artificial que integra LM Studio e Open WebUI para executar modelos de linguagem localmente, com controle sobre inferência, recursos computacionais e ciclo de vida dos modelos.',

    description: [
      'O Local AI Stack é um projeto pessoal criado para utilizar modelos de linguagem diretamente no meu computador, explorando a execução local de IA sem depender de serviços externos de inferência.',
      'A solução combina LM Studio como ambiente de execução dos modelos e Open WebUI como interface de interação, permitindo experimentar diferentes configurações e administrar o consumo dos recursos de hardware.',
    ],

    featured: true,

    technologies: [
      'LM Studio',
      'Open WebUI',
      'Qwen3',
      'LLMs',
      'GPU NVIDIA',
      'Docker',
      'Linux',
      'API Local',
    ],

    links: {
      github: 'https://github.com/cesarrafaeljunior/local-ai-stack',
      caseStudy: '/projects/local-ai-stack',
    },

    sourceVisibility: 'public',
    detailPage: true,

    context: [
      'O projeto surgiu da necessidade de experimentar e utilizar modelos de linguagem em um ambiente próprio, com maior controle sobre configurações, execução e utilização dos recursos computacionais.',
      'Como o computador também é utilizado para desenvolvimento e outras atividades, a infraestrutura precisava permitir carregar modelos quando necessário e liberar memória e processamento após sua utilização.',
      'A solução foi organizada a partir da integração entre ferramentas existentes, priorizando praticidade, flexibilidade e facilidade de operação.',
    ],

    role: [
      'Fui responsável pela configuração do ambiente, seleção e integração das ferramentas, instalação dos componentes e ajustes necessários para a execução local dos modelos.',
      'Configurei a utilização do LM Studio como mecanismo de inferência e sua integração com o Open WebUI, separando a execução dos modelos da interface utilizada para interagir com eles.',
      'Também explorei configurações de contexto, utilização da GPU e estratégias de carregamento e descarregamento dos modelos para adequar o consumo de recursos às necessidades de uso.',
    ],

    technicalChallenges: [
      'Execução de modelos de linguagem em hardware local com recursos limitados.',
      'Gerenciamento de memória RAM e memória de vídeo (VRAM).',
      'Configuração e integração do LM Studio com o Open WebUI.',
      'Disponibilização de uma API local para comunicação entre os componentes.',
      'Ajuste da janela de contexto e dos parâmetros de execução dos modelos.',
      'Utilização da aceleração por GPU para processamento da inferência.',
      'Alternância entre diferentes modelos conforme a necessidade.',
      'Carregamento e descarregamento de modelos para liberação de recursos.',
      'Organização de um ambiente de IA reutilizável para estudos e uso cotidiano.',
    ],

    architecture: [
      'A arquitetura separa a interface de interação do mecanismo responsável pela inferência. O Open WebUI fornece a experiência de uso, enquanto o LM Studio gerencia os modelos e disponibiliza o serviço local utilizado pela interface.',
      'Os modelos são executados no próprio computador, utilizando os recursos de processamento e memória disponíveis. Essa separação permite explorar diferentes modelos e configurações sem substituir toda a interface de interação.',
      'O ambiente foi planejado para funcionar sob demanda, evitando manter modelos carregados permanentemente quando seus recursos são necessários para outras atividades.',
    ],

    decisions: [
      'Utilizar ferramentas existentes e especializadas em vez de desenvolver um mecanismo próprio de inferência.',
      'Separar a interface web do serviço responsável pela execução dos modelos.',
      'Priorizar execução local para manter controle sobre o ambiente e reduzir a dependência de serviços de inferência externos.',
      'Adotar gerenciamento sob demanda dos modelos para evitar consumo permanente de recursos computacionais.',
      'Manter flexibilidade para experimentar modelos e configurações diferentes conforme as limitações do hardware.',
    ],

    learnings: [
      'O projeto ampliou meu conhecimento sobre execução local de modelos de linguagem e sobre a relação entre tamanho do modelo, janela de contexto, memória disponível e desempenho da inferência.',
      'Também proporcionou experiência prática na integração de ferramentas de IA, configuração de serviços locais e administração de recursos computacionais, especialmente no uso de aceleração por GPU.',
      'A experiência reforçou a importância de avaliar limitações de infraestrutura e trade-offs operacionais antes de escolher ferramentas ou modelos para uma solução.',
    ],
  },
];
