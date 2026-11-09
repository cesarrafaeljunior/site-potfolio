import { Project } from '../../types/typesProject';

export const PROJECTS_ACADEMICS: Project[] = [
  {
    id: 'kenzie-kars-frontend',
    slug: 'kenzie-kars-frontend',
    title: 'Kenzie Kars — Frontend',
    subtitle: 'Marketplace de veículos com Next.js e React',
    category: 'academic',

    shortDescription:
      'Interface de um marketplace de veículos desenvolvida com Next.js, React e TypeScript, oferecendo pesquisa avançada, gerenciamento de anúncios, autenticação, comparação de preços com a FIPE e interação entre usuários.',

    description: [
      'O Kenzie Kars é um projeto acadêmico desenvolvido em equipe, com a proposta de construir uma plataforma de compra e venda de veículos, conectando anunciantes e potenciais compradores.',
      'O frontend oferece uma experiência de navegação por anúncios, filtros de pesquisa, visualização detalhada de veículos, gerenciamento de contas, publicação de anúncios e comentários.',
      'A aplicação foi desenvolvida com Next.js, React e TypeScript, utilizando Chakra UI para construção da interface, React Hook Form e Yup para gerenciamento e validação de formulários, além de integrações com APIs REST.',
    ],

    featured: false,

    coverImage: '/assets/images/projects/kenzie-kars/inicio.gif',
    coverImageAlt:
      'Página inicial do Kenzie Kars, identificado na interface como Motors Shop, com banner de veículo e apresentação do marketplace.',

    technologies: [
      'Next.js 13',
      'React 18',
      'TypeScript',
      'Chakra UI',
      'React Hook Form',
      'Yup',
      'Axios',
      'Context API',
      'REST API',
      'CSS-in-JS',
    ],

    links: {
      github: 'https://github.com/cesarrafaeljunior/kenzie-kars-frontend',
      caseStudy: '/projects/kenzie-kars-frontend',
    },

    sourceVisibility: 'public',
    detailPage: true,

    context: [
      'O projeto foi desenvolvido durante uma experiência acadêmica em equipe, com o objetivo de simular o desenvolvimento de um produto digital completo para o mercado automotivo.',
      'A plataforma precisava atender diferentes perfis de usuários, permitindo que vendedores publicassem veículos e compradores consultassem anúncios, aplicassem filtros e interagissem com os anunciantes.',
      'A aplicação também deveria trabalhar com informações específicas do domínio automotivo, como marca, modelo, ano, quilometragem, combustível e preços de referência.',
    ],

    problem: [
      'Construir um marketplace envolve múltiplos fluxos de navegação e interação, incluindo autenticação, cadastro de usuários, publicação de anúncios, pesquisa e gerenciamento de informações.',
      'O desafio do frontend era organizar essas funcionalidades em uma experiência consistente, integrando diferentes serviços e mantendo o estado da aplicação sincronizado com as informações recebidas das APIs.',
      'Também foi necessário estruturar formulários com validação, apresentar dados dinâmicos e adaptar a interface para diferentes tamanhos de tela.',
    ],

    role: [
      'Participei de um projeto de desenvolvimento colaborativo, com construção de uma aplicação frontend para um marketplace de veículos.',
      'O trabalho envolveu a implementação de funcionalidades utilizando React, Next.js e TypeScript, com integração a serviços REST e utilização de componentes de interface.',
      'A experiência também envolveu a organização do código em componentes, páginas, formulários e contextos, além da colaboração técnica necessária ao desenvolvimento de uma aplicação em equipe.',
    ],

    technicalChallenges: [
      'Desenvolvimento de uma aplicação frontend utilizando Next.js e React.',
      'Organização de componentes reutilizáveis com TypeScript.',
      'Gerenciamento de estados compartilhados utilizando Context API.',
      'Consumo de APIs REST com Axios.',
      'Implementação de autenticação e gerenciamento de sessão.',
      'Criação de formulários para cadastro, autenticação e gerenciamento de anúncios.',
      'Validação de dados utilizando React Hook Form e Yup.',
      'Implementação de filtros por marca, modelo, ano, combustível, cor, preço e quilometragem.',
      'Construção de interfaces responsivas utilizando Chakra UI.',
      'Integração com serviço externo para consulta de informações automotivas.',
      'Preenchimento automático de informações do veículo a partir do modelo selecionado.',
      'Comparação entre preço anunciado e preço de referência FIPE.',
      'Implementação de comentários em anúncios.',
      'Organização de fluxos de navegação, perfis e recuperação de senha.',
      'Tratamento de estados de carregamento, respostas e falhas de requisições.',
    ],

    architecture: [
      'O frontend utiliza a estrutura de páginas do Next.js, com componentes React responsáveis pela apresentação dos anúncios, formulários, filtros, cabeçalho, rodapé e elementos de interação.',
      'A aplicação organiza estados compartilhados em contextos específicos, incluindo autenticação, usuários, anúncios e comentários.',
      'A camada de serviços centraliza a configuração das requisições HTTP com Axios, enquanto os formulários utilizam React Hook Form e Yup para gerenciamento dos campos e validações.',
      'A navegação entre páginas permite acessar a listagem de veículos, os detalhes dos anúncios, o cadastro e os perfis de usuários.',
    ],

    decisions: [
      'Utilizar Next.js como framework para estruturação da aplicação React.',
      'Adotar TypeScript para tipagem dos componentes, modelos e respostas das APIs.',
      'Utilizar Chakra UI para padronizar componentes visuais e facilitar a construção de layouts responsivos.',
      'Centralizar estados compartilhados em contextos separados por domínio funcional.',
      'Utilizar React Hook Form e Yup para organização e validação dos formulários.',
      'Separar componentes de apresentação das responsabilidades de comunicação HTTP.',
      'Organizar a pesquisa de anúncios por meio de filtros específicos do domínio automotivo.',
      'Apresentar indicadores visuais para anúncios com preço abaixo da referência FIPE.',
    ],

    integrations: [
      'Integração com API REST para consulta, cadastro, atualização e exclusão de anúncios.',
      'Consumo de serviço de informações automotivas para obtenção de marcas, modelos e valores de referência FIPE.',
      'Integração com ViaCEP para consulta de informações relacionadas a endereços.',
      'Integração com endpoints de autenticação, usuários e comentários.',
      'O frontend foi desenvolvido como parte do ecossistema Kenzie Kars, com um backend próprio implementado em Node.js, Express e PostgreSQL.',
    ],

    learnings: [
      'O projeto proporcionou experiência prática no desenvolvimento de aplicações React de maior porte, com múltiplas páginas, componentes e funcionalidades integradas.',
      'Também contribuiu para o aprofundamento de conceitos de gerenciamento de estado, integração com APIs, construção de formulários, validação de dados e experiência do usuário.',
      'A participação no desenvolvimento em equipe reforçou a importância da organização do código, da comunicação entre integrantes e da definição de contratos entre frontend e backend.',
    ],

    gallery: [
      {
        src: '/assets/images/projects/kenzie-kars/Filtros.gif',
        alt: 'Demonstração da pesquisa e filtragem de anúncios de veículos.',
        caption: 'Pesquisa avançada e filtragem de veículos por diferentes características.',
      },
      {
        src: '/assets/images/projects/kenzie-kars/Anuncio.gif',
        alt: 'Interface de criação e gerenciamento de anúncios de veículos.',
        caption: 'Formulário de publicação de anúncios com informações detalhadas do veículo.',
      },
      {
        src: '/assets/images/projects/kenzie-kars/Tabela-FIPE.gif',
        alt: 'Formulário de anúncio com preenchimento de dados automotivos e valor de referência FIPE.',
        caption: 'Consulta de modelos e preenchimento de informações relacionadas à tabela FIPE.',
      },
      {
        src: '/assets/images/projects/kenzie-kars/Boa-Compra.gif',
        alt: 'Interface do marketplace apresentando anúncios e identificação de oportunidades de compra.',
        caption: 'Destaque visual para anúncios com preço inferior à referência FIPE.',
      },
      {
        src: '/assets/images/projects/kenzie-kars/Comentarios.gif',
        alt: 'Interface de interação e comentários associados aos anúncios.',
        caption: 'Funcionalidade de comentários para interação entre usuários.',
      },
    ],
  },
  {
    id: 'kenzie-kars-backend',
    slug: 'kenzie-kars-backend',
    title: 'Kenzie Kars — Backend',
    subtitle: 'API REST para marketplace de veículos',
    category: 'academic',

    shortDescription:
      'API REST desenvolvida com Node.js, Express e TypeScript para gerenciamento de usuários, veículos, anúncios e comentários, com autenticação JWT, persistência em PostgreSQL e modelagem relacional utilizando TypeORM.',

    description: [
      'O backend do Kenzie Kars é uma API REST desenvolvida em equipe para atender às operações de um marketplace de compra e venda de veículos.',
      'A aplicação implementa funcionalidades relacionadas ao gerenciamento de usuários, autenticação, anúncios de veículos, endereços e comentários, utilizando PostgreSQL para persistência dos dados.',
      'A arquitetura foi organizada com Express, TypeScript e TypeORM, separando rotas, controladores, serviços, entidades, validações e middlewares.',
    ],

    featured: false,

    technologies: [
      'Node.js',
      'TypeScript',
      'Express',
      'PostgreSQL',
      'TypeORM',
      'JWT',
      'Bcrypt',
      'Yup',
      'Migrations',
      'Nodemailer',
      'REST API',
    ],

    links: {
      github: 'https://github.com/cesarrafaeljunior/kenzie-kars-backend',
      caseStudy: '/projects/kenzie-kars-backend',
    },

    sourceVisibility: 'public',
    detailPage: true,

    context: [
      'O backend foi desenvolvido como parte de um projeto acadêmico em equipe, com o objetivo de disponibilizar os serviços necessários ao funcionamento de uma plataforma de anúncios automotivos.',
      'A aplicação precisava armazenar informações de usuários e veículos, manter relacionamentos entre as entidades e oferecer operações seguras para criação, consulta, atualização e exclusão de registros.',
      'O projeto também contemplava autenticação, recuperação de senha, filtragem de anúncios e comunicação com o frontend desenvolvido em React e Next.js.',
    ],

    problem: [
      'A implementação de um marketplace exige uma estrutura de dados capaz de representar anúncios, vendedores, características dos veículos, imagens, endereços e comentários.',
      'O desafio do backend era organizar essas informações em um modelo relacional consistente e disponibilizar operações HTTP para diferentes fluxos de utilização da plataforma.',
      'Também era necessário controlar o acesso a funcionalidades restritas, validar as informações recebidas e tratar erros de maneira padronizada.',
    ],

    role: [
      'Participei do desenvolvimento de um projeto backend colaborativo, utilizando Node.js, Express e TypeScript para implementação de serviços REST.',
      'A experiência envolveu a construção de uma API estruturada em camadas, com entidades relacionais, operações de persistência, validações e mecanismos de autenticação.',
      'O desenvolvimento em equipe também exigiu alinhamento entre contratos de API, estrutura dos dados e necessidades da aplicação frontend.',
    ],

    technicalChallenges: [
      'Construção de uma API REST utilizando Node.js e Express.',
      'Organização do código em rotas, controladores, serviços e middlewares.',
      'Modelagem de entidades e relacionamentos utilizando TypeORM.',
      'Persistência de dados em PostgreSQL.',
      'Criação e execução de migrations para evolução do banco de dados.',
      'Implementação de autenticação utilizando JWT.',
      'Armazenamento e verificação de senhas utilizando Bcrypt.',
      'Controle de acesso a operações protegidas.',
      'Validação de requisições utilizando Yup.',
      'Implementação de operações CRUD para usuários e anúncios.',
      'Gerenciamento de comentários associados aos veículos anunciados.',
      'Criação de filtros para consulta de anúncios por características automotivas.',
      'Implementação de paginação de resultados.',
      'Tratamento centralizado de erros HTTP.',
      'Implementação de fluxo de recuperação de senha por e-mail.',
      'Integração com frontend por meio de endpoints REST.',
    ],

    architecture: [
      'A API utiliza Express para definição das rotas HTTP e uma organização em camadas que separa controladores, serviços, entidades, schemas de validação e middlewares.',
      'Os controladores recebem as requisições e direcionam a execução para os serviços, responsáveis pelas operações de negócio e pelo acesso aos repositórios.',
      'A persistência é realizada utilizando TypeORM e PostgreSQL, com entidades relacionadas para usuários, endereços, anúncios, imagens, comentários e características dos veículos.',
      'O projeto utiliza migrations para controlar mudanças na estrutura do banco de dados, mantendo a sincronização automática de schema desativada.',
      'Os middlewares atuam na validação das requisições, na verificação de autenticação e na identificação de recursos necessários à execução das operações.',
    ],

    decisions: [
      'Utilizar Node.js e Express para desenvolvimento da API REST.',
      'Adotar TypeScript para tipagem das entidades, contratos e serviços.',
      'Utilizar TypeORM para modelagem relacional e persistência dos dados.',
      'Separar responsabilidades entre rotas, controladores, serviços e middlewares.',
      'Utilizar migrations para controlar a evolução do banco de dados.',
      'Implementar autenticação baseada em JWT.',
      'Utilizar Bcrypt para proteção das credenciais armazenadas.',
      'Aplicar validação de entrada por meio de schemas Yup.',
      'Implementar consultas paginadas para listagens de anúncios.',
      'Representar características dos veículos por meio de entidades relacionadas.',
      'Centralizar o tratamento de erros da aplicação.',
    ],

    integrations: [
      'Integração com PostgreSQL para armazenamento dos dados da plataforma.',
      'Disponibilização de endpoints REST para autenticação, usuários, endereços, anúncios e comentários.',
      'Utilização de Nodemailer para envio de mensagens relacionadas à recuperação de senha.',
      'Integração com o frontend Kenzie Kars desenvolvido em Next.js, React e TypeScript.',
      'Os valores de referência FIPE são recebidos e armazenados nos dados dos anúncios; a consulta externa de informações automotivas é realizada pelo frontend.',
    ],

    learnings: [
      'O projeto fortaleceu conhecimentos de desenvolvimento backend com Node.js, Express e TypeScript, especialmente na organização de APIs REST e separação de responsabilidades.',
      'Também proporcionou experiência com modelagem relacional, persistência de dados, autenticação, validação de requisições e gerenciamento de migrations.',
      'A implementação contribuiu para a compreensão da integração entre frontend e backend e da necessidade de estabelecer contratos consistentes entre componentes de uma aplicação.',
      'O desenvolvimento em equipe reforçou a importância da colaboração técnica, da organização das entregas e da manutenção de uma estrutura de código compreensível para diferentes desenvolvedores.',
    ],
  },
  {
    id: 'digivice-frontend',
    slug: 'digivice-frontend',
    title: 'Digivice',
    subtitle: 'Catálogo interativo de Digimons com Angular',
    category: 'academic',

    shortDescription:
      'Aplicação web desenvolvida com Angular para explorar uma coleção de Digimons, realizar buscas por nome e nível e visualizar personagens em um Digivice interativo.',

    description: [
      'O Digivice é uma aplicação web inspirada no universo Digimon, desenvolvida para explorar informações sobre diferentes criaturas digitais por meio de uma interface interativa.',
      'A aplicação permite consultar Digimons, realizar buscas por nome, filtrar por nível de evolução e selecionar personagens para visualização em um dispositivo virtual inspirado no Digivice.',
      'O projeto utiliza Angular e TypeScript, consumindo dados de uma API pública e compartilhando o estado do Digimon selecionado entre componentes.',
    ],

    featured: false,

    coverImage: '/assets/images/projects/digivice/listagem.png',
    coverImageAlt:
      'Interface do Digivice com dispositivo virtual, filtros de pesquisa e lista de Digimons.',

    technologies: ['Angular 16', 'TypeScript', 'RxJS', 'HTML5', 'CSS3', 'HTTP Client', 'REST API'],

    links: {
      github: 'https://github.com/cesarrafaeljunior/digivice-frontend',
      deploy: 'https://digivice-six.vercel.app/',
      caseStudy: '/projects/digivice-frontend',
    },

    sourceVisibility: 'public',
    detailPage: true,

    context: [
      'O projeto foi desenvolvido como uma experiência prática de frontend, utilizando uma temática inspirada em Digimon para aplicar conceitos de componentização, consumo de APIs e gerenciamento de estado.',
      'A proposta era criar uma interface na qual os usuários pudessem consultar personagens e interagir com um dispositivo virtual, combinando elementos visuais temáticos com funcionalidades de pesquisa e navegação.',
    ],

    problem: [
      'A aplicação precisava apresentar dados obtidos de uma API externa e permitir diferentes formas de interação com os resultados, incluindo pesquisa, filtragem e seleção de personagens.',
      'Outro desafio era manter a informação do Digimon selecionado sincronizada entre a listagem, o dispositivo virtual e a área de informações, sem concentrar toda a lógica em um único componente.',
    ],

    role: [
      'Desenvolvi a interface da aplicação, incluindo a listagem de Digimons, os controles de pesquisa, a filtragem por nível e o dispositivo virtual utilizado para apresentar o personagem selecionado.',
      'Implementei o consumo de dados da API pública por meio do HttpClient do Angular e a organização dos resultados utilizando RxJS.',
      'Também desenvolvi o compartilhamento do estado do Digimon selecionado entre componentes, permitindo navegar entre personagens e alternar a exibição de informações.',
    ],

    technicalChallenges: [
      'Consumo de uma API REST externa utilizando Angular HttpClient.',
      'Manipulação de respostas assíncronas com RxJS e Observables.',
      'Implementação de pesquisa por nome de Digimon.',
      'Filtragem dos personagens por nível de evolução.',
      'Compartilhamento de estado entre componentes utilizando BehaviorSubject.',
      'Sincronização entre a listagem de personagens e o Digivice virtual.',
      'Implementação de navegação entre Digimons selecionados.',
      'Tratamento de falhas nas consultas à API externa.',
      'Organização da interface em componentes reutilizáveis.',
      'Construção de uma identidade visual inspirada no dispositivo Digivice.',
    ],

    architecture: [
      'A aplicação utiliza a estrutura de componentes do Angular, com responsabilidades separadas para listagem, apresentação do Digimon e dispositivo virtual.',
      'O DigimonService concentra as requisições HTTP à API pública, enquanto o SelectedDigimonService compartilha o estado do personagem selecionado e controla a navegação utilizando BehaviorSubject do RxJS.',
      'A interface é atualizada a partir dos dados recebidos pelos serviços, mantendo a lógica de comunicação separada dos componentes de apresentação.',
    ],

    decisions: [
      'Utilizar Angular para organizar a aplicação em componentes com responsabilidades distintas.',
      'Centralizar o consumo da API em um serviço dedicado.',
      'Utilizar RxJS e BehaviorSubject para compartilhar informações entre componentes.',
      'Separar a listagem de personagens da representação visual do Digivice.',
      'Implementar navegação entre personagens sem exigir novas pesquisas a cada interação.',
      'Adotar uma identidade visual inspirada no universo Digimon.',
    ],

    integrations: [
      'Consumo direto da API pública Digimon API para consultar personagens e seus níveis de evolução.',
      'O projeto também possui uma API complementar desenvolvida em Java e Spring Boot, documentada separadamente no repositório digivice-api. A versão do frontend analisada não utiliza essa API complementar como fonte de dados.',
    ],

    learnings: [
      'O projeto consolidou conhecimentos de Angular, TypeScript, componentização e consumo de serviços REST.',
      'Também proporcionou experiência prática com programação reativa, compartilhamento de estado entre componentes e manipulação de dados assíncronos.',
      'A implementação ajudou a compreender a importância de separar responsabilidades entre serviços, componentes de apresentação e mecanismos de comunicação.',
    ],

    gallery: [
      {
        src: '/assets/images/projects/digivice/listagem.png',
        alt: 'Listagem de Digimons com dispositivo virtual e controles de pesquisa.',
        caption: 'Interface principal com listagem de personagens e controles de pesquisa.',
      },
      {
        src: '/assets/images/projects/digivice/filtro.png',
        alt: 'Pesquisa de um Digimon pelo nome e seleção de nível In Training.',
        caption: 'Pesquisa por nome e filtragem por nível de evolução.',
      },
      {
        src: '/assets/images/projects/digivice/selecionado.png',
        alt: 'Digimon selecionado exibido no dispositivo Digivice virtual.',
        caption: 'Visualização de um personagem no dispositivo virtual.',
      },
      {
        src: '/assets/images/projects/digivice/informacoes.png',
        alt: 'Digivice com informações do Digimon selecionado, incluindo nome e nível.',
        caption: 'Exibição das informações do personagem e integração com a seleção.',
      },
    ],
  },
  {
    id: 'digivice-api',
    slug: 'digivice-api',
    title: 'Digivice API',
    subtitle: 'API REST em Java e Spring Boot para consulta de Digimons',
    category: 'academic',

    shortDescription:
      'API REST desenvolvida com Java 17 e Spring Boot para consultar informações de Digimons em um serviço externo, disponibilizando endpoints com filtros por nome e nível de evolução.',

    description: [
      'A Digivice API é uma aplicação backend desenvolvida com Java e Spring Boot para disponibilizar consultas de Digimons por meio de uma interface REST.',
      'O projeto utiliza uma API pública como fonte de dados, realizando requisições HTTP e disponibilizando os resultados por meio de endpoints próprios.',
      'A implementação permite consultar todos os personagens ou aplicar filtros por nome e nível, além de possuir um mecanismo de tratamento de exceções para erros retornados nas consultas.',
    ],

    featured: false,

    technologies: [
      'Java 17',
      'Spring Boot 3.1.5',
      'Spring Web',
      'REST API',
      'RestTemplate',
      'Maven',
      'Docker',
      'HTTP',
    ],

    links: {
      github: 'https://github.com/cesarrafaeljunior/digivice-api',
      caseStudy: '/projects/digivice-api',
    },

    sourceVisibility: 'public',
    detailPage: true,

    context: [
      'O projeto foi desenvolvido como um exercício prático de backend, complementando os estudos de desenvolvimento de aplicações web com Java e Spring Boot.',
      'A proposta era implementar uma camada própria de acesso a dados externos, utilizando endpoints REST para disponibilizar informações de Digimons de maneira estruturada.',
      'A API também faz parte do conjunto de estudos relacionado ao Digivice, embora tenha sido implementada como um serviço independente do frontend Angular atualmente publicado.',
    ],

    problem: [
      'O desafio era desenvolver uma API capaz de consumir informações de um serviço externo e disponibilizar diferentes formas de consulta para seus consumidores.',
      'A solução precisava receber parâmetros opcionais, determinar o tipo de consulta, realizar a comunicação HTTP com a fonte de dados e retornar respostas estruturadas.',
      'Também era necessário compreender o comportamento de falhas nas integrações e organizar o tratamento das exceções geradas durante as requisições.',
    ],

    role: [
      'Desenvolvi a API utilizando Java 17 e Spring Boot, organizando os componentes responsáveis pelo recebimento das requisições, execução das consultas e retorno das informações.',
      'Implementei consultas para recuperação da lista de Digimons, busca por nome e filtragem por nível de evolução.',
      'Utilizei RestTemplate para integrar a aplicação ao serviço externo e desenvolvi um tratamento de exceções para representar erros nas respostas HTTP.',
      'Também configurei a estrutura de construção com Maven e um Dockerfile para permitir o empacotamento e a execução da aplicação em container.',
    ],

    technicalChallenges: [
      'Construção de endpoints REST utilizando Spring Boot.',
      'Consumo de uma API externa por meio de RestTemplate.',
      'Utilização de parâmetros opcionais em requisições HTTP.',
      'Implementação de consultas por nome e nível de evolução.',
      'Conversão das respostas externas para objetos Java.',
      'Organização das responsabilidades entre Controller, Service e DTO.',
      'Tratamento de exceções relacionadas às consultas externas.',
      'Padronização básica das respostas de erro HTTP.',
      'Configuração do projeto com Maven.',
      'Criação de um Dockerfile para empacotamento da aplicação.',
    ],

    architecture: [
      'A aplicação possui uma organização em camadas, separando o recebimento das requisições HTTP, a lógica de consulta e a representação dos dados retornados.',
      'O DigimonController expõe o endpoint GET /digimons e recebe os parâmetros opcionais name e level.',
      'O DigimonService realiza as chamadas ao serviço externo por meio de RestTemplate, enquanto o DigimonDTO representa as informações recebidas.',
      'O projeto também utiliza um manipulador global de exceções para transformar determinadas falhas de consulta em respostas HTTP com informações sobre o erro.',
    ],

    decisions: [
      'Utilizar Spring Boot para desenvolver a interface REST.',
      'Manter a comunicação com a API externa em uma camada de serviço.',
      'Utilizar DTO para representar os dados dos Digimons.',
      'Disponibilizar um endpoint principal com filtros opcionais.',
      'Utilizar RestTemplate para comunicação HTTP com a fonte externa.',
      'Implementar tratamento de exceções com ControllerAdvice.',
      'Utilizar Maven para gerenciamento das dependências e construção do projeto.',
      'Disponibilizar um Dockerfile para execução da aplicação em container.',
    ],

    integrations: [
      'Integração HTTP com a Digimon API pública, utilizada como fonte dos dados dos personagens.',
      'O serviço disponibiliza o endpoint GET /digimons, aceitando os parâmetros opcionais name ou level para seleção do tipo de consulta.',
      'O projeto é complementar ao Digivice Frontend, mas o frontend publicado consulta diretamente a API pública, sem passar por esta implementação Spring Boot.',
    ],

    learnings: [
      'O desenvolvimento consolidou conhecimentos de construção de APIs REST com Java e Spring Boot, incluindo Controllers, Services, DTOs e integração com APIs externas.',
      'Também proporcionou experiência com requisições HTTP, manipulação de parâmetros, respostas tipadas e tratamento de exceções.',
      'O projeto contribuiu para compreender a importância da separação de responsabilidades entre as camadas de uma aplicação backend e os cuidados necessários ao consumir serviços de terceiros.',
    ],
  },
  {
    id: 'market-maker',
    slug: 'market-maker',
    title: 'Market Maker',
    subtitle: 'API REST para gerenciamento de pedidos e operações de restaurantes',
    category: 'academic',

    shortDescription:
      'API REST desenvolvida com Node.js, Express e TypeScript para gerenciamento de restaurantes e bares, incluindo usuários, permissões, categorias, produtos, mesas e pedidos, com autenticação JWT e persistência em PostgreSQL.',

    description: [
      'O Market Maker é um projeto de desenvolvimento backend voltado ao gerenciamento de pedidos e operações de estabelecimentos como bares e restaurantes.',
      'A solução foi concebida para substituir processos manuais de registro de pedidos, permitindo organizar informações sobre produtos, mesas, funcionários e comandas por meio de uma API REST.',
      'A implementação utiliza Node.js, Express, TypeScript e PostgreSQL, com TypeORM para persistência e modelagem de dados, além de autenticação JWT, validações e testes automatizados.',
      'O projeto explora a construção de uma aplicação backend com múltiplos domínios relacionados, controle de acesso a operações administrativas e regras de negócio associadas ao funcionamento de estabelecimentos comerciais.',
    ],

    featured: false,

    technologies: [
      'Node.js',
      'TypeScript',
      'Express',
      'PostgreSQL',
      'TypeORM',
      'JWT',
      'Bcrypt',
      'Yup',
      'Jest',
      'Supertest',
      'SQLite',
      'Migrations',
      'REST API',
    ],

    links: {
      github: 'https://github.com/cesarrafaeljunior/market-maker',
      caseStudy: '/projects/market-maker',
    },

    sourceVisibility: 'public',
    detailPage: true,

    context: [
      'O projeto surgiu a partir de um problema comum em bares e restaurantes: a dependência de registros manuais para controle de mesas, produtos e pedidos.',
      'Nesse tipo de operação, a falta de centralização das informações pode dificultar a comunicação entre funcionários, gerar inconsistências nas comandas e aumentar o trabalho operacional.',
      'A proposta do Market Maker foi estruturar uma API capaz de centralizar esses registros, oferecendo operações para administrar o catálogo de produtos, organizar mesas e associar pedidos aos funcionários responsáveis.',
      'A aplicação também contempla diferentes perfis de acesso, distinguindo operações administrativas das funcionalidades relacionadas ao atendimento.',
    ],

    problem: [
      'Desenvolver uma solução de gerenciamento para restaurantes exige representar diferentes entidades de negócio e os relacionamentos existentes entre elas.',
      'Produtos pertencem a categorias, pedidos estão associados a mesas e funcionários, e um mesmo pedido pode conter diferentes produtos.',
      'O desafio foi organizar essas informações em um banco de dados relacional e disponibilizar operações REST que permitissem consultar e modificar os registros de maneira estruturada.',
      'Também foi necessário implementar autenticação, controle de permissões em rotas administrativas, validações de entrada e tratamento de erros durante a execução das operações.',
    ],

    role: [
      'Atuei no desenvolvimento da API utilizando Node.js, Express e TypeScript, estruturando os módulos responsáveis pelo gerenciamento dos principais recursos do sistema.',
      'O trabalho envolveu implementação de endpoints REST, definição de entidades e relacionamentos com TypeORM, persistência em PostgreSQL e organização das responsabilidades entre rotas, controladores e serviços.',
      'Também foram trabalhados mecanismos de autenticação com JWT, verificação de permissões administrativas, validação de dados com Yup e tratamento centralizado de exceções.',
      'O projeto proporcionou experiência prática na construção e organização de testes de integração utilizando Jest, Supertest e um banco SQLite em memória.',
    ],

    technicalChallenges: [
      'Desenvolvimento de uma API REST utilizando Node.js, Express e TypeScript.',
      'Separação de responsabilidades entre rotas, controladores, serviços e middlewares.',
      'Modelagem relacional de usuários, categorias, produtos, mesas e pedidos.',
      'Implementação de relacionamentos entre entidades utilizando TypeORM.',
      'Representação da associação entre pedidos e produtos por meio de uma entidade intermediária.',
      'Persistência dos dados em PostgreSQL.',
      'Criação de migrations para evolução do esquema do banco de dados.',
      'Implementação de autenticação utilizando JSON Web Token (JWT).',
      'Proteção de operações administrativas com middlewares de autenticação e verificação de perfil.',
      'Armazenamento e verificação de senhas utilizando Bcrypt.',
      'Validação de dados recebidos pela API utilizando Yup.',
      'Implementação de operações CRUD para usuários, categorias, produtos e mesas.',
      'Criação de pedidos associados a mesas, funcionários e produtos.',
      'Consulta de pedidos vinculados a uma mesa específica.',
      'Implementação de exclusão lógica de pedidos utilizando soft delete.',
      'Tratamento centralizado de erros e respostas HTTP.',
      'Criação de testes de integração para os principais endpoints.',
      'Configuração de banco SQLite em memória para o ambiente de testes.',
    ],

    architecture: [
      'A aplicação segue uma organização em camadas, utilizando Express para configuração dos endpoints HTTP e separando as responsabilidades entre rotas, controladores, serviços, entidades e middlewares.',
      'As rotas recebem as requisições e aplicam os middlewares necessários. Os controladores encaminham as operações para os serviços, que executam a lógica de acesso e manipulação dos dados.',
      'A persistência utiliza TypeORM e PostgreSQL, com entidades que representam usuários, mesas, categorias, produtos, pedidos e os vínculos entre pedidos e produtos.',
      'O módulo de autenticação utiliza JWT para representar a sessão do usuário. Nas rotas protegidas, middlewares verificam o token e, quando necessário, a permissão administrativa.',
      'O projeto também possui schemas de validação com Yup, tratamento centralizado de exceções e migrations para gerenciar alterações na estrutura do banco de dados.',
      'Para os testes automatizados, a configuração de persistência permite utilizar SQLite em memória, isolando o ambiente de testes do banco PostgreSQL utilizado no desenvolvimento.',
    ],

    decisions: [
      'Utilizar Express como base da API REST, mantendo a organização dos endpoints em módulos separados.',
      'Adotar TypeScript para tipagem dos dados e maior organização do código.',
      'Utilizar TypeORM para mapear entidades e representar os relacionamentos do domínio.',
      'Escolher PostgreSQL para persistência relacional das informações.',
      'Separar a implementação dos recursos em rotas, controladores e serviços.',
      'Utilizar JWT para autenticação e middlewares para proteger operações específicas.',
      'Diferenciar permissões administrativas por meio de uma propriedade de perfil do usuário.',
      'Utilizar Bcrypt para armazenamento seguro dos hashes de senha.',
      'Adotar Yup para validação dos dados de entrada.',
      'Representar a relação entre pedidos e produtos utilizando uma entidade intermediária.',
      'Utilizar exclusão lógica para preservar registros de pedidos encerrados ou removidos.',
      'Adotar migrations para controlar a evolução do banco de dados.',
      'Utilizar Jest e Supertest para estruturar testes dos endpoints HTTP.',
      'Configurar SQLite em memória para execução dos testes de integração.',
    ],

    integrations: [
      'Integração com PostgreSQL para armazenamento persistente das informações da aplicação.',
      'Mapeamento das entidades e execução de operações no banco de dados utilizando TypeORM.',
      'Disponibilização de endpoints REST para autenticação, usuários, categorias, produtos, mesas e pedidos.',
      'Utilização de JWT para autenticação nas operações protegidas.',
      'Utilização de SQLite em memória como banco de dados para testes automatizados.',
      'O repositório também disponibiliza documentação da API gerada a partir de uma coleção de requisições HTTP.',
    ],

    learnings: [
      'O desenvolvimento do Market Maker contribuiu para consolidar conhecimentos de construção de APIs REST com Node.js, Express e TypeScript.',
      'O projeto proporcionou experiência com modelagem de banco de dados relacional, relacionamentos entre entidades, persistência utilizando ORM e organização de migrations.',
      'Também permitiu aprofundar conceitos relacionados a autenticação, autorização, validação de dados, tratamento de erros e separação de responsabilidades em aplicações backend.',
      'A construção dos testes reforçou a importância de validar o comportamento dos endpoints e utilizar ambientes de teste independentes da infraestrutura de desenvolvimento.',
      'A experiência contribuiu para compreender como organizar diferentes domínios de negócio em uma mesma aplicação e como estruturar uma API para atender a processos operacionais relacionados entre si.',
    ],
  },
  {
    id: 'media-atlas',
    slug: 'media-atlas',
    title: 'MediaAtlas',
    subtitle: 'Plataforma full stack para descoberta e organização de mídias',
    category: 'personal',

    shortDescription:
      'Plataforma pessoal para descobrir, catalogar e organizar filmes, séries, animes, jogos e livros, com biblioteca personalizada, acompanhamento de consumo, avaliações e integrações com provedores externos de metadados.',

    description: [
      'O MediaAtlas é uma plataforma full stack desenvolvida para centralizar a descoberta, organização e acompanhamento de diferentes tipos de mídia em um único ambiente.',
      'O projeto surgiu da proposta de reunir filmes, séries, animes, jogos e livros em uma experiência integrada, permitindo que cada usuário organize sua própria biblioteca e acompanhe sua jornada de consumo.',
      'A solução combina um frontend Angular com uma API desenvolvida em Java e Spring Boot, utilizando PostgreSQL para persistência e integrações com serviços externos para obtenção de catálogos e metadados.',
      'O MediaAtlas é um produto pessoal em evolução, com planejamento de expansão e futura identidade sob o nome Archeion Atlas.',
    ],

    featured: false,

    coverImage: '/assets/images/projects/media-atlas/inicio.png',
    coverImageAlt:
      'Página inicial do MediaAtlas, apresentando a biblioteca pessoal, mídias adicionadas recentemente e navegação entre categorias.',

    technologies: [
      'Angular',
      'TypeScript',
      'SCSS',
      'Java 21',
      'Spring Boot',
      'PostgreSQL',
      'Spring Data JPA',
      'Hibernate',
      'Flyway',
      'Docker',
      'Docker Compose',
      'Nginx',
      'APIs REST',
      'TMDB',
      'IGDB',
      'Open Library',
    ],

    links: {
      caseStudy: '/projects/media-atlas',
    },

    sourceVisibility: 'private',
    sourceLabel: 'Código-fonte privado',
    detailPage: true,

    context: [
      'O projeto surgiu da necessidade de organizar diferentes interesses de entretenimento em um único ambiente, reduzindo a fragmentação entre plataformas especializadas em filmes, séries, jogos e livros.',
      'Em vez de depender de ferramentas distintas para descobrir conteúdos e acompanhar o que já foi consumido, a proposta do MediaAtlas é oferecer uma biblioteca pessoal com diferentes categorias de mídia e uma experiência consistente de navegação.',
      'O projeto também foi pensado como um ambiente de aprendizado e evolução contínua, permitindo aplicar conhecimentos de desenvolvimento full stack, arquitetura de software, integração com APIs e modelagem de dados.',
      'A solução possui uma infraestrutura própria, com frontend, backend e banco de dados organizados em serviços separados, permitindo sua execução em ambiente local e por meio de containers.',
    ],

    problem: [
      'A organização de uma coleção pessoal de entretenimento se torna mais complexa quando diferentes tipos de mídia possuem estruturas, metadados e formas de acompanhamento específicas.',
      'Filmes, séries, animes, jogos e livros apresentam características distintas, exigindo um modelo capaz de representar informações comuns sem perder as particularidades de cada categoria.',
      'Outro desafio envolve a integração com múltiplos provedores externos, que oferecem formatos de dados, mecanismos de consulta e comportamentos diferentes.',
      'Além da obtenção dos metadados, era necessário separar as informações públicas dos conteúdos das informações pessoais de cada usuário, como itens adicionados à biblioteca, status de acompanhamento e avaliações.',
      'A solução também precisava oferecer uma experiência de navegação consistente, mantendo a complexidade das integrações e da persistência isolada da interface.',
    ],

    role: [
      'Sou responsável pelo desenvolvimento e evolução do MediaAtlas, atuando nas diferentes camadas da aplicação, desde a construção da interface até o desenvolvimento da API e da infraestrutura de execução.',
      'No frontend, desenvolvi páginas de catálogo, biblioteca pessoal, perfil, autenticação, importação de mídias e visualização das integrações, organizando a experiência em componentes e funcionalidades específicas.',
      'No backend, trabalhei na estruturação da API com Java e Spring Boot, persistência em PostgreSQL, modelagem de entidades e integração com provedores externos de metadados.',
      'Também configurei a infraestrutura containerizada, incluindo a comunicação entre frontend, backend e banco de dados, além do gerenciamento das evoluções do schema por meio do Flyway.',
      'O trabalho envolve decisões sobre organização do código, separação de responsabilidades, tratamento de falhas externas, estrutura de dados e evolução gradual do produto.',
    ],

    technicalChallenges: [
      'Desenvolvimento de uma aplicação full stack com Angular e Spring Boot.',
      'Organização de um domínio que contempla diferentes categorias de mídia.',
      'Modelagem de dados para representar conteúdos e bibliotecas pessoais.',
      'Separação entre metadados externos e informações próprias de cada usuário.',
      'Consumo e tratamento de respostas de múltiplas APIs externas.',
      'Normalização de informações provenientes de diferentes provedores.',
      'Implementação de fluxos de busca e importação de conteúdos.',
      'Gerenciamento de estados de acompanhamento dentro da biblioteca pessoal.',
      'Desenvolvimento de interfaces para catálogos e listagens com filtros.',
      'Implementação de autenticação e acesso às informações do usuário.',
      'Construção de uma área de perfil com indicadores da biblioteca.',
      'Tratamento de indisponibilidade e falhas nas integrações externas.',
      'Criação de uma interface para diagnóstico de conectividade dos provedores.',
      'Persistência relacional utilizando Spring Data JPA e Hibernate.',
      'Gerenciamento de migrations do banco de dados utilizando Flyway.',
      'Configuração de ambiente containerizado com Docker Compose.',
      'Comunicação entre frontend Angular, API Spring Boot e PostgreSQL.',
      'Disponibilização do frontend por meio do Nginx.',
      'Organização de uma aplicação com múltiplos módulos e responsabilidades.',
    ],

    architecture: [
      'O MediaAtlas utiliza uma arquitetura full stack com separação entre frontend, backend e banco de dados. O frontend Angular é responsável pela navegação e apresentação das informações, enquanto a API Spring Boot concentra a lógica de acesso aos dados e comunicação com serviços externos.',
      'A camada backend utiliza Java 21, Spring Boot, Spring Data JPA e Hibernate para estruturar o acesso aos dados persistidos em PostgreSQL. As alterações no schema são administradas por migrations com Flyway.',
      'As integrações com provedores de metadados são concentradas na camada backend, permitindo que o frontend utilize contratos próprios da aplicação em vez de depender diretamente dos formatos de cada serviço externo.',
      'A infraestrutura de execução utiliza Docker Compose para organizar os serviços da aplicação. O frontend é servido pelo Nginx, enquanto o backend e o PostgreSQL são executados em containers próprios.',
      'Essa organização permite evoluir separadamente a interface, as regras da aplicação e os mecanismos de integração e persistência.',
    ],

    decisions: [
      'Adotar Angular para desenvolver uma interface modular e organizada por funcionalidades.',
      'Utilizar Java e Spring Boot para implementação da API e das integrações externas.',
      'Concentrar a comunicação com provedores de metadados no backend.',
      'Utilizar PostgreSQL para persistência de dados da aplicação.',
      'Aplicar Spring Data JPA e Hibernate no mapeamento e acesso às entidades.',
      'Utilizar Flyway para versionar e executar alterações no banco de dados.',
      'Separar as informações do catálogo das informações pessoais de acompanhamento dos usuários.',
      'Organizar a experiência de biblioteca em categorias de mídia e estados de acompanhamento.',
      'Implementar uma área de diagnóstico para acompanhar a disponibilidade das integrações externas.',
      'Adotar Docker Compose para facilitar a configuração e execução da infraestrutura.',
      'Utilizar Nginx para servir o frontend na configuração containerizada.',
      'Manter o código-fonte privado durante a evolução do produto e seu planejamento de publicação.',
    ],

    integrations: [
      'TMDB — provedor utilizado para consulta de informações relacionadas a filmes, séries e pessoas.',
      'IGDB — provedor utilizado para consulta de catálogos e metadados de jogos.',
      'Open Library — integração configurada para consulta de informações bibliográficas, obras, edições e autores.',
      'A aplicação possui uma área administrativa de diagnóstico das integrações, permitindo consultar o estado de configuração e conectividade dos provedores.',
      'O tratamento das integrações considera cenários de disponibilidade e falha, mantendo a apresentação de estados de erro quando um provedor não pode ser consultado.',
    ],

    learnings: [
      'O MediaAtlas ampliou minha experiência no desenvolvimento de um produto full stack, envolvendo não apenas a implementação de funcionalidades, mas também decisões sobre organização do domínio, arquitetura, infraestrutura e evolução da aplicação.',
      'O projeto reforçou a importância de desacoplar a interface dos provedores externos, especialmente quando diferentes serviços apresentam contratos e comportamentos distintos.',
      'Também proporcionou experiência com modelagem relacional, persistência de informações pessoais, gerenciamento de migrations e execução de serviços em ambientes containerizados.',
      'No frontend, o desenvolvimento consolidou conhecimentos de organização de interfaces mais complexas, experiência do usuário, navegação por categorias e visualização de informações agregadas.',
      'A evolução do MediaAtlas também contribuiu para uma visão mais orientada a produto, considerando os problemas que a aplicação busca resolver, a experiência de utilização e a manutenção de uma base técnica preparada para novas funcionalidades.',
    ],

    gallery: [
      {
        src: '/assets/images/projects/media-atlas/biblioteca.png',
        alt: 'Biblioteca pessoal do MediaAtlas com séries organizadas por status de acompanhamento.',
        caption:
          'Biblioteca pessoal com categorias de mídia, filtros de acompanhamento e coleções do usuário.',
      },
      {
        src: '/assets/images/projects/media-atlas/filmes.png',
        alt: 'Catálogo de filmes do MediaAtlas com pôsteres, informações de lançamento, classificação e avaliação.',
        caption:
          'Catálogo de filmes com apresentação visual dos títulos e informações obtidas dos provedores de metadados.',
      },
      {
        src: '/assets/images/projects/media-atlas/series.png',
        alt: 'Catálogo de séries e animes do MediaAtlas com capas, anos de lançamento e avaliações.',
        caption:
          'Exploração de séries e animes com identificação de categorias, estados e avaliações.',
      },
      {
        src: '/assets/images/projects/media-atlas/importacoes.png',
        alt: 'Tela de importação de jogos do MediaAtlas exibindo resultados de pesquisa e ações para importar.',
        caption:
          'Fluxo de descoberta e importação de jogos utilizando informações de um catálogo externo.',
      },
      {
        src: '/assets/images/projects/media-atlas/integracoes.png',
        alt: 'Painel de diagnóstico das integrações TMDB, IGDB e Open Library, incluindo indicadores de disponibilidade e erro.',
        caption:
          'Monitoramento de integrações externas, com informações de conectividade e tratamento visual de falhas.',
      },
      {
        src: '/assets/images/projects/media-atlas/login.png',
        alt: 'Tela de autenticação do MediaAtlas com formulário de login e identidade visual roxa.',
        caption:
          'Experiência de autenticação com identidade visual própria e acesso à conta do usuário.',
      },
      {
        src: '/assets/images/projects/media-atlas/perfil_1.png',
        alt: 'Página de perfil do MediaAtlas com banner, avatar, estatísticas da biblioteca e indicadores de acompanhamento.',
        caption: 'Perfil do usuário com resumo da biblioteca e indicadores da jornada de consumo.',
      },
      {
        src: '/assets/images/projects/media-atlas/perfil_2.png',
        alt: 'Detalhes do perfil do MediaAtlas com últimas adições, informações da conta e atalhos para a biblioteca.',
        caption: 'Resumo de atividades, histórico de adições e informações da biblioteca pessoal.',
      },
    ],
  },
];
