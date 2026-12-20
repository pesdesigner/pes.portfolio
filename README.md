# Portfolio | Paulo Eduardo

Portfolio pessoal desenvolvido com React e Vite para apresentar perfil profissional, projetos em destaque, hobbies e canais de contato.

## Tecnologias

- React 18
- Vite 5
- CSS customizado com suporte a tema claro e escuro
- GitHub Actions para deploy no GitHub Pages

## Funcionalidades

- Hero section com foto, capa e resumo profissional
- Cards de projetos com stacks e links para os repositórios
- Sessão de hobbies com links externos
- Footer com redes sociais
- Alternância entre modo claro e dark mode com persistência em `localStorage`
- Deploy automatizado para GitHub Pages via GitHub Actions

## Projetos em destaque

- [GameQuiz](https://gamequiz-ten.vercel.app/) — quiz temático com pegada retrô para explorar conhecimentos em jogos. [Repositório](https://github.com/pesdesigner/gamequiz).
- [Super Trunfo Fighter II](https://super-trunfo-fighter-ii.vercel.app/) — jogo inspirado em Super Trunfo com personagens de Street Fighter. [Repositório](https://github.com/pesdesigner/super-trunfo-fighter-II).
- [Organizador Financeiro Web](https://organizador-financeiro-web.vercel.app/) — aplicação para organização financeira com interface moderna. [Repositório](https://github.com/pesdesigner/organizador-financeiro-web).
- [Organizador Financeiro API](https://github.com/pesdesigner/organizador-financeiro-api) — API para organização financeira desenvolvida em Node.js e TypeScript.
- [Inglês em Prática](https://pesdesigner.github.io/ingles-em-pratica) — um guia simples para quem está começando a aprender inglês. [Repositório](https://github.com/pesdesigner/ingles-em-pratica).

## Como executar localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
```

Os arquivos finais são gerados na pasta `dist`.

## Deploy

O projeto possui workflow em `.github/workflows/deploy-pages.yml`.

Ao publicar mudanças na branch `main`, o GitHub Actions:

1. instala as dependências
2. executa o build com Vite
3. publica o conteúdo de `dist` no GitHub Pages

Depois do primeiro push, habilite em `Settings > Pages` a opção `Build and deployment: GitHub Actions`.

## Repositório

https://github.com/pesdesigner/pes.portfolio
