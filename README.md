# César Rafael — Portfolio

Portfólio profissional desenvolvido para apresentar minha trajetória em desenvolvimento de software, liderança técnica, arquitetura e projetos pessoais.

A aplicação foi construída em **Angular** com foco em performance, organização, responsividade e uma identidade visual própria.

## 🌐 Acessar

[Ver portfolio](https://site-potfolio.vercel.app/)

---

## Sobre o projeto

Este projeto representa a evolução do meu portfolio profissional.

Mais do que uma página para listar tecnologias, a proposta é apresentar minha trajetória através de contexto:

- quem sou;
- como penso engenharia;
- minha evolução profissional;
- projetos que desenvolvi;
- decisões técnicas e arquiteturais;
- formas de contato.

O design utiliza uma estética escura com referências sutis a pixel art e desenvolvimento de games, mantendo uma apresentação voltada ao ambiente profissional.

---

## Tecnologias

### Frontend

- Angular 22
- TypeScript
- SCSS
- Angular Signals
- Standalone Components
- Angular Router

### Arquitetura e recursos

- Zoneless Change Detection
- Lazy Loading
- Componentização por domínio
- Design Tokens com CSS Custom Properties
- Layout responsivo
- Formulário de contato integrado ao Formspree
- Navegação por âncoras
- Rotas para estudos de caso de projetos

---

## Estrutura do portfolio

A aplicação está dividida nas principais áreas:

### Hero

Apresentação inicial com minha posição profissional, stack principal e acesso rápido aos principais canais.

### Sobre

Resumo da minha trajetória e da forma como penso desenvolvimento, arquitetura e liderança técnica.

### Experiência

Linha do tempo interativa mostrando minha evolução desde os estudos iniciais até a atuação como Tech Lead.

### Projetos

Biblioteca de projetos dividida entre projetos profissionais, pessoais, acadêmicos e experimentações técnicas.

Alguns projetos possuem páginas próprias preparadas para estudos de caso mais detalhados.

### Contato

Área para contato direto através de email, LinkedIn, GitHub ou formulário integrado.

---

## Arquitetura

O projeto segue uma organização baseada em responsabilidades e funcionalidades.

```text
src/
├── app/
│   ├── features/
│   │   ├── home/
│   │   └── projects/
│   │
│   ├── shared/
│   │   └── components/
│   │
│   ├── app.config.ts
│   └── app.routes.ts
│
├── styles/
│   ├── _tokens.scss
│   ├── _reset.scss
│   ├── _typography.scss
│   └── _animations.scss
│
└── styles.scss
