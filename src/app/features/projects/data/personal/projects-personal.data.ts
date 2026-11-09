import { Project } from '../../types/typesProject';

export const PROJECTS_PERSONAL: Project[] = [
  {
    id: 'archeion-stream',
    slug: 'archeion-stream',
    title: 'Archeion Stream',
    subtitle: 'Streaming pessoal self-hosted com acesso remoto privado',
    category: 'personal',
    shortDescription:
      'Infraestrutura de mídia self-hosted baseada em Jellyfin, com bibliotecas persistentes, identidade visual própria e acesso privado por Tailscale.',
    description: [
      'O Archeion Stream reúne implantação, configuração, personalização e operação de um servidor de mídia pessoal executado em infraestrutura própria.',
      'A solução usa o Jellyfin como motor de catálogo e reprodução, enquanto o projeto concentra a topologia Docker, os volumes persistentes, a organização das bibliotecas, a marca e os procedimentos operacionais.',
    ],
    coverImage: '/assets/images/projects/archeion-stream/dashboard.webp',
    cardImage: '/assets/images/projects/archeion-stream/dashboard-card.webp',
    coverImageAlt: 'Página inicial do Archeion Stream com coleções e mídias do catálogo',
    technologies: [
      'Jellyfin 12',
      'Docker Compose',
      'Linux',
      'Bash',
      'Tailscale',
      'Python',
      'SQLite',
      'CSS',
    ],
    links: {
      github: 'https://github.com/cesarrafaeljunior/archeion-stream',
      caseStudy: '/projects/archeion-stream',
    },
    sourceVisibility: 'public',
    detailPage: true,
    gallery: [
      {
        src: '/assets/images/projects/archeion-stream/dashboard.webp',
        alt: 'Página inicial do Archeion Stream',
        caption:
          'Catálogo pessoal organizado por bibliotecas, coleções e continuidade de reprodução.',
      },
      {
        src: '/assets/images/projects/archeion-stream/colecoes.webp',
        alt: 'Coleções organizadas no Archeion Stream',
        caption:
          'Agrupamentos temáticos facilitam a navegação por franquias e conjuntos relacionados.',
      },
      {
        src: '/assets/images/projects/archeion-stream/detalhes.webp',
        alt: 'Detalhes de uma mídia no Archeion Stream',
        caption: 'Metadados, faixas de áudio e legendas reunidos pela experiência do Jellyfin.',
      },
      {
        src: '/assets/images/projects/archeion-stream/menu-lateral.webp',
        alt: 'Menu lateral do Archeion Stream',
        caption: 'Navegação reúne bibliotecas, atalhos do usuário e acesso administrativo.',
      },
      {
        src: '/assets/images/projects/archeion-stream/marca.webp',
        alt: 'Configuração da identidade visual do Archeion Stream',
        caption: 'Marca, imagens e CSS adaptam a interface à identidade do projeto.',
      },
      {
        src: '/assets/images/projects/archeion-stream/painel.webp',
        alt: 'Painel administrativo do servidor Archeion Stream',
        caption:
          'Administração centralizada de bibliotecas, dispositivos, atividade e armazenamento.',
      },
    ],
    context: [
      'O projeto surgiu para manter um acervo pessoal acessível em diferentes dispositivos sem depender de uma plataforma comercial para organizar a biblioteca local.',
      'Por ser uma instalação doméstica com arquivos e dados de uso reais, privacidade, previsibilidade operacional e separação entre código versionado e estado persistente são requisitos centrais.',
    ],
    problem: [
      'Disponibilizar o catálogo fora da rede local sem expor desnecessariamente o serviço à internet e sem incorporar mídias, credenciais ou dados operacionais ao repositório.',
      'A infraestrutura também precisava lidar com bibliotecas distribuídas em diferentes montagens e permitir a retirada segura do disco externo.',
    ],
    role: [
      'Projetei e mantive a implantação Docker do Jellyfin, a estratégia de volumes, os scripts de inicialização e ejeção segura, a organização do acervo e a identidade visual.',
      'Também documentei a arquitetura, os limites autorais da solução, os procedimentos de operação e as decisões de segurança para acesso privado.',
    ],
    technicalChallenges: [
      'Validar o UUID e a estrutura do disco antes de iniciar o serviço, evitando bibliotecas vazias ou montagens incorretas.',
      'Montar mídias como somente leitura e manter configuração, cache, banco e arquivos reais fora do controle de versão.',
      'Restringir a interface web ao loopback ou ao IP Tailscale, sem publicação acidental em todas as interfaces.',
      'Executar o contêiner com usuário não privilegiado, capacidades removidas e bloqueio de elevação de privilégios.',
      'Reconciliar itens de catálogo no SQLite de forma transacional, com dry-run e verificação de integridade.',
      'Desligar e desmontar o disco externo com validações antes da remoção física.',
    ],
    architecture: [
      'Clientes autorizados acessam o host Linux pela rede local ou por uma rede Tailscale privada.',
      'Docker Compose executa o Jellyfin com configuração e cache persistentes, bibliotecas locais e externas montadas separadamente.',
      'As bibliotecas entram no contêiner como somente leitura; o estado mutável fica isolado nos volumes de configuração e cache.',
      'Scripts Bash validam ambiente, montagens e dispositivos, enquanto uma ferramenta Python trata reconciliações específicas do catálogo.',
    ],
    decisions: [
      'Usar Jellyfin como base de streaming, deixando explícito que o trabalho autoral está na composição, personalização e operação da solução.',
      'Fixar uma versão estável corrigida do Jellyfin em vez de usar tags flutuantes.',
      'Adotar acesso remoto privado por Tailscale e vínculo seguro das portas por padrão.',
      'Interpretar apenas variáveis permitidas no arquivo de ambiente, sem executar seu conteúdo como código shell.',
    ],
    integrations: [
      'Tailscale conecta apenas os dispositivos autorizados ao servidor doméstico.',
      'Volumes do host integram bibliotecas locais, disco externo e armazenamento montado.',
      'Jellyfin fornece catálogo, metadados, reprodução e administração.',
    ],
    learnings: [
      'Operar um serviço self-hosted exige tratar atualização, armazenamento e superfície de rede como partes do produto, não como detalhes posteriores.',
      'Defaults seguros e validações automatizadas reduzem riscos operacionais sem tornar a rotina doméstica mais complexa.',
    ],
  },
  {
    id: 'orbiafly-backend',
    slug: 'orbiafly-backend',
    title: 'OrbiaFly — Back-end',
    subtitle: 'API financeira modular com Java e Spring Boot',
    category: 'personal',
    shortDescription:
      'API para gestão financeira pessoal, com regras de saldo, despesas, cartões, recebimentos, empréstimos e projeções organizadas em um monólito modular.',
    description: [
      'O back-end do OrbiaFly concentra as regras de uma aplicação pessoal de organização financeira executada em infraestrutura própria.',
      'A API diferencia saldo real, valores previstos, limite de crédito e competência financeira, preservando rastreabilidade nas operações que movimentam contas.',
    ],
    coverImage: '/assets/images/projects/orbiafly/recebimentos.png',
    coverImageAlt: 'Tela de recebimentos do OrbiaFly consumindo a API financeira',
    technologies: [
      'Java 21',
      'Spring Boot',
      'PostgreSQL',
      'Flyway',
      'Spring Security',
      'JWT',
      'Docker',
      'Testcontainers',
      'REST',
    ],
    links: {
      github: 'https://github.com/cesarrafaeljunior/orbiafly-back-end',
      caseStudy: '/projects/orbiafly-backend',
    },
    sourceVisibility: 'public',
    detailPage: true,
    gallery: [
      {
        src: '/assets/images/projects/orbiafly/recebimentos.png',
        alt: 'Tela de recebimentos esperados do OrbiaFly',
        caption: 'Recebimentos previstos e efetivados permanecem semanticamente separados na API.',
      },
      {
        src: '/assets/images/projects/orbiafly/gastos_avulsos.png',
        alt: 'Tela de gastos avulsos do OrbiaFly',
        caption: 'Gastos pontuais formam um domínio próprio, sem gerar recorrências futuras.',
      },
      {
        src: '/assets/images/projects/orbiafly/compras_cartao.png',
        alt: 'Tela de compras no cartão do OrbiaFly',
        caption:
          'Compras e parcelas preservam competência, limite comprometido e histórico financeiro.',
      },
    ],
    context: [
      'O OrbiaFly nasceu para substituir controles financeiros manuais por um produto que representa corretamente contas, despesas recorrentes, gastos eventuais, cartões, compras parceladas, recebimentos e empréstimos.',
      'Como o sistema lida com dados financeiros pessoais, consistência, isolamento por usuário e rastreabilidade das movimentações são requisitos centrais.',
    ],
    problem: [
      'Uma lista genérica de entradas e saídas não representa bem conceitos como saldo disponível, limite de crédito, competência, vencimento, previsão e efetivação.',
      'O desafio foi modelar esses conceitos sem duplicar efeitos financeiros e permitir que novos módulos evoluíssem dentro de uma única aplicação implantável.',
    ],
    role: [
      'Modelei os domínios financeiros, implementei casos de uso e contratos REST e organizei a aplicação em módulos com fronteiras explícitas entre domínio, aplicação, persistência e web.',
      'Também implementei autenticação, isolamento dos registros por usuário, migrações de banco e a infraestrutura local baseada em Docker.',
    ],
    technicalChallenges: [
      'Manter pagamentos, estornos, ajustes e transferências transacionais e auditáveis.',
      'Evitar débitos duplicados com locks, constraints e operações idempotentes.',
      'Derivar saldos a partir de uma razão de movimentações, sem cache mutável como fonte de verdade.',
      'Representar compras parceladas, despesas mensais e projeções com regras de competência distintas.',
      'Isolar consultas e mutações pelo identificador do usuário autenticado.',
      'Evoluir o esquema PostgreSQL com migrações Flyway compatíveis com dados existentes.',
    ],
    architecture: [
      'Monólito modular organizado por domínio e implantado como uma única aplicação Spring Boot.',
      'Controllers limitados ao transporte HTTP e casos de uso expostos por contratos da camada de aplicação.',
      'Entidades JPA não são expostas diretamente; DTOs e factories delimitam os contratos externos.',
      'PostgreSQL como banco principal, Flyway para schema e Testcontainers nos testes de persistência.',
    ],
    decisions: [
      'BigDecimal permanece como autoridade para valores monetários.',
      'Previsões não alteram saldo real antes da efetivação.',
      'Estornos geram movimentações compensatórias em vez de apagar o histórico.',
      'JWT stateless e BCrypt protegem autenticação e senhas.',
    ],
    integrations: [
      'API REST consumida pelo front-end Angular por meio de contratos tipados.',
      'Nginx encaminha chamadas de mesma origem para o back-end em produção.',
      'Docker Compose provisiona PostgreSQL, pgAdmin e a aplicação para desenvolvimento local.',
    ],
    learnings: [
      'Regras financeiras ganham clareza quando previsão, competência e efetivação são conceitos distintos no modelo.',
      'Fronteiras internas bem definidas permitem evoluir um monólito sem antecipar a complexidade operacional de microserviços.',
    ],
  },
  {
    id: 'orbiafly-frontend',
    slug: 'orbiafly-frontend',
    title: 'OrbiaFly — Front-end',
    subtitle: 'Experiência financeira responsiva construída com Angular',
    category: 'personal',
    shortDescription:
      'Interface responsiva para acompanhar contas, despesas, cartões, recebimentos e empréstimos com hierarquia visual clara e estado organizado por feature.',
    description: [
      'O front-end transforma os diferentes domínios financeiros do OrbiaFly em fluxos operacionais claros para desktop e dispositivos móveis.',
      'A interface usa Angular moderno, componentes standalone, signals e stores por feature para manter estado, filtros e comunicação com a API previsíveis.',
    ],
    coverImage: '/assets/images/projects/orbiafly/contas.png',
    coverImageAlt: 'Tela de contas financeiras do OrbiaFly',
    technologies: [
      'Angular 22',
      'TypeScript',
      'Signals',
      'RxJS',
      'SCSS',
      'REST',
      'Nginx',
      'Docker',
      'Vitest',
    ],
    links: {
      github: 'https://github.com/cesarrafaeljunior/orbiafly-front-end',
      caseStudy: '/projects/orbiafly-frontend',
    },
    sourceVisibility: 'public',
    detailPage: true,
    gallery: [
      {
        src: '/assets/images/projects/orbiafly/contas.png',
        alt: 'Tela de contas financeiras do OrbiaFly',
        caption: 'Visão de contas, saldo disponível e movimentações financeiras.',
      },
      {
        src: '/assets/images/projects/orbiafly/despesas_fixas.png',
        alt: 'Tela mensal de despesas fixas do OrbiaFly',
        caption: 'Gestão mensal com filtros, progresso e estados de pagamento.',
      },
      {
        src: '/assets/images/projects/orbiafly/cartoes.png',
        alt: 'Tela de cartões de crédito do OrbiaFly',
        caption:
          'Cartões e limites apresentados sem misturar crédito disponível com saldo bancário.',
      },
      {
        src: '/assets/images/projects/orbiafly/emprestimos.png',
        alt: 'Tela de empréstimos do OrbiaFly',
        caption: 'Acompanhamento de valores a pagar e a receber em um fluxo dedicado.',
      },
    ],
    context: [
      'A aplicação precisava reunir múltiplos fluxos financeiros sem assumir a aparência densa de um ERP e sem perder clareza em telas menores.',
      'A documentação define uma interface escura, moderna e minimalista, com navegação escalável, contraste adequado e uso semântico das cores.',
    ],
    problem: [
      'Cada domínio possui estados, filtros e ações diferentes, mas todos precisam compartilhar linguagem visual, feedback e padrões de navegação.',
      'O desafio foi equilibrar densidade de informação, responsividade e previsibilidade sem adicionar uma biblioteca pesada de estado ou gráficos.',
    ],
    role: [
      'Desenhei a arquitetura de features, implementei páginas, componentes, stores, clientes REST e o shell responsivo com sidebar no desktop e drawer no mobile.',
      'Também consolidei tokens de design, feedback por toasts, máscaras monetárias e testes de componentes e serviços.',
    ],
    technicalChallenges: [
      'Sincronizar dados remotos, filtros locais e atualizações otimistas com rollback em caso de falha.',
      'Representar valores monetários no navegador sem introduzir erros visuais de ponto flutuante.',
      'Criar layouts operacionais densos que continuem utilizáveis em telas móveis.',
      'Manter estados de carregamento, erro e vazio consistentes entre as features.',
      'Proteger rotas e anexar autenticação somente às chamadas privadas da API.',
    ],
    architecture: [
      'Componentes standalone e rotas carregadas de forma lazy por feature.',
      'Signals como base de estado local e stores dedicados para cada domínio.',
      'Clientes REST separados da camada de apresentação e modelos tipados por feature.',
      'Shell compartilhado com sidebar responsiva, toasts globais e tokens de design centralizados.',
    ],
    decisions: [
      'Evitar NgRx enquanto signals e services atenderem a complexidade real.',
      'Manter cálculos financeiros e agregações no back-end, deixando o front-end focado em interação.',
      'Usar HTML e CSS acessíveis para visualizações simples em vez de adicionar uma biblioteca de gráficos.',
      'Consumir a API em produção pela mesma origem, com proxy Nginx em /api.',
    ],
    integrations: [
      'API REST do OrbiaFly para autenticação e operações financeiras.',
      'LocalStorage para persistência da sessão JWT entre recarregamentos.',
      'Nginx e Docker para servir a SPA e encaminhar chamadas ao serviço privado.',
    ],
    learnings: [
      'Um sistema financeiro fica mais compreensível quando a interface reflete os limites do domínio em vez de concentrar tudo em uma única tela.',
      'Stores pequenos por feature e contratos tipados mantêm a evolução previsível sem exigir uma camada global de estado.',
    ],
  },
  // {
  //   id: 'ascenda-crm',
  //   slug: 'ascenda-crm',
  //   title: 'Ascenda CRM',
  //   subtitle: 'CRM independente',
  //   category: 'personal',
  //   shortDescription:
  //     'Projeto independente de CRM, preparado para organizar contatos, oportunidades e rotinas comerciais.',
  //   technologies: ['Produto', 'CRM', 'Interface', 'Organização'],
  //   links: {
  //     caseStudy: '/projects/ascenda-crm',
  //   },
  //   sourceVisibility: 'private',
  //   sourceLabel: 'Código-fonte privado',
  //   detailPage: true,
  // },

  {
    id: 'ascenda-crm-site',
    slug: 'ascenda-crm-site',
    title: 'Ascenda — Site Institucional',
    subtitle: 'Experiência digital para apresentação de soluções de crédito',
    category: 'personal',

    shortDescription:
      'Site institucional desenvolvido para apresentar as soluções financeiras da Ascenda, orientar potenciais clientes e facilitar o contato comercial por meio de uma interface moderna e intuitiva.',

    description: [
      'O Ascenda CRM Site é a presença digital da marca Ascenda, criada para apresentar modalidades de crédito, comunicar a proposta de valor do negócio e orientar visitantes durante a jornada inicial de solicitação.',
      'O site reúne informações sobre as soluções disponíveis, apresenta as etapas do processo de atendimento e oferece caminhos para contato comercial, com uma identidade visual baseada em tons de azul e verde.',
      'O projeto concentra a experiência pública de apresentação da marca, sendo distinto da aplicação de CRM utilizada para gerenciamento dos processos internos.',
    ],

    featured: false,

    coverImage: '/assets/images/projects/ascenda-crm-site/inicio.png',
    coverImageAlt:
      'Página inicial do site Ascenda, apresentando as modalidades de crédito e chamadas para simulação.',

    technologies: ['HTML', 'CSS', 'Frontend', 'UI/UX', 'Landing Page'],

    links: {
      caseStudy: '/projects/ascenda-crm-site',
    },

    sourceVisibility: 'not-public',
    sourceLabel: 'Código-fonte não público',
    detailPage: true,

    context: [
      'O projeto foi concebido para estabelecer a presença digital da Ascenda e oferecer aos visitantes um ponto de entrada para conhecer suas soluções financeiras.',
      'Diferentes modalidades de crédito precisam ser apresentadas de forma organizada, utilizando uma linguagem acessível e uma experiência de navegação que facilite a identificação das opções disponíveis.',
      'Além de apresentar os serviços, o site busca aproximar o visitante dos canais de atendimento, comunicando a proposta da marca e as etapas gerais do processo de solicitação.',
    ],

    problem: [
      'A apresentação de diferentes soluções financeiras em um único ambiente exige uma organização clara das informações para evitar confusão entre modalidades, condições e públicos atendidos.',
      'O desafio de interface foi construir uma experiência que combinasse identidade de marca, comunicação comercial e facilidade de navegação, sem sobrecarregar o visitante com informações.',
      'Outro ponto importante foi apresentar uma jornada compreensível, desde o conhecimento das modalidades até o direcionamento para os canais de atendimento.',
    ],

    role: [
      'Desenvolvimento da interface do site institucional, estruturando as seções de apresentação da marca, soluções financeiras, informações institucionais, funcionamento do processo e contato.',
      'Organização dos componentes visuais e da hierarquia de informações, utilizando títulos, descrições, cards e chamadas para ação para orientar a navegação.',
      'Construção de uma identidade visual consistente ao longo das páginas, combinando cores, tipografia, elementos gráficos e componentes de interface.',
      'Implementação da apresentação das modalidades de crédito e dos elementos de direcionamento para atendimento comercial.',
    ],

    technicalChallenges: [
      'Estruturação de uma página institucional com múltiplas seções e diferentes objetivos de comunicação.',
      'Organização visual de modalidades de crédito em componentes de fácil identificação.',
      'Construção de uma identidade visual consistente entre as seções.',
      'Definição de hierarquia tipográfica e distribuição de conteúdo.',
      'Apresentação de um fluxo de solicitação dividido em quatro etapas.',
      'Organização das chamadas para ação relacionadas à simulação e ao contato comercial.',
      'Composição de layouts com cards, elementos gráficos, gradientes e imagens.',
      'Equilíbrio entre conteúdo institucional, apresentação de serviços e conversão comercial.',
    ],

    architecture: [
      'O site é organizado em seções com responsabilidades específicas: apresentação inicial, soluções financeiras, informações sobre a marca, explicação do processo e contato.',
      'A navegação principal permite acessar os diferentes conteúdos, enquanto os elementos de chamada para ação direcionam a atenção para os próximos passos da jornada do visitante.',
      'Os cards de soluções agrupam as modalidades de crédito apresentadas pela Ascenda, e a seção de funcionamento organiza visualmente o processo em quatro etapas.',
    ],

    decisions: [
      'Utilizar uma identidade visual baseada em azul-escuro, verde e branco para estabelecer consistência entre as seções.',
      'Destacar as modalidades de crédito por meio de cards individuais, facilitando a comparação visual das opções.',
      'Organizar a jornada apresentada ao visitante em quatro etapas sequenciais.',
      'Distribuir chamadas para ação ao longo do site, incluindo direcionamentos para simulação e contato.',
      'Separar o conteúdo institucional das informações específicas sobre as soluções financeiras.',
      'Utilizar elementos visuais e tipográficos para estabelecer hierarquia entre mensagens principais e informações complementares.',
    ],

    learnings: [
      'O desenvolvimento do projeto proporcionou experiência na construção de interfaces institucionais com foco na comunicação de produtos e serviços.',
      'Também reforçou a importância de estruturar conteúdos a partir da jornada do usuário, organizando informações para facilitar a compreensão e o acesso aos próximos passos.',
      'A experiência contribuiu para o desenvolvimento de uma visão mais integrada entre implementação frontend, identidade visual, experiência do usuário e objetivos de negócio.',
    ],

    gallery: [
      {
        src: '/assets/images/projects/ascenda-crm-site/solucoes.png',
        alt: 'Seção de soluções da Ascenda com cards de diferentes modalidades de crédito.',
        caption:
          'Apresentação das modalidades de crédito com cards informativos e ações para conhecer cada solução.',
      },
      {
        src: '/assets/images/projects/ascenda-crm-site/sobre.png',
        alt: 'Seção Sobre Nós apresentando a proposta e os valores da marca Ascenda.',
        caption:
          'Comunicação institucional da marca, destacando atendimento, simplicidade e transparência.',
      },
      {
        src: '/assets/images/projects/ascenda-crm-site/como_funciona.png',
        alt: 'Seção Como Funciona mostrando as quatro etapas da jornada de solicitação de crédito.',
        caption:
          'Representação visual do processo em quatro etapas: dados, modalidade, análise e recebimento do crédito.',
      },
      {
        src: '/assets/images/projects/ascenda-crm-site/fale_conosco.png',
        alt: 'Seção de contato da Ascenda com chamada para atendimento pelo WhatsApp e links sociais.',
        caption:
          'Área de contato comercial com chamada para WhatsApp, informações de atendimento e redes sociais.',
      },
    ],
  },

  // {
  //   id: 'kagefall',
  //   slug: 'kagefall',
  //   title: 'Kagefall',
  //   subtitle: 'MMORPG / Game Development',
  //   category: 'personal',
  //   shortDescription:
  //     'Projeto pessoal ligado a desenvolvimento de jogo/MMORPG e experimentação técnica.',
  //   technologies: ['Game Development', 'MMORPG', 'Experimentação técnica'],
  //   links: {
  //     caseStudy: '/projects/kagefall',
  //   },
  //   sourceVisibility: 'private',
  //   sourceLabel: 'Código-fonte privado',
  //   detailPage: true,
  // }
];
