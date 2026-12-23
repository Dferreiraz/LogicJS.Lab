<h1 align="center">
  🧪 LogicJS.Lab
</h1>

<p align="center">
  <strong>Laboratório de Lógica de Programação com JavaScript</strong><br>
  <em>Front-End • Vanilla JavaScript ES6+ • Tailwind CSS v4 • GitHub Pages</em>
</p>

<p align="center">
  <a href="https://dferreiraz.github.io/LogicJS.Lab/">
    <img src="https://img.shields.io/badge/%F0%9F%94%97_Demo_ao_vivo-GitHub_Pages-181717?style=flat&logo=github&logoColor=white" alt="Demo ao vivo no GitHub Pages">
  </a>
  <img src="https://img.shields.io/github/actions/workflow/status/Dferreiraz/LogicJS.Lab/ci.yml?branch=main&label=CI" alt="CI">
  <img src="https://img.shields.io/github/license/Dferreiraz/LogicJS.Lab" alt="Licença MIT">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black" alt="JavaScript ES6+">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
</p>

<p align="center">
  <a href="https://dferreiraz.github.io/LogicJS.Lab/"><strong>▶ Acessar a demo ao vivo</strong></a>
</p>

---

## 💻 Sobre o projeto

O **LogicJS.Lab** é um laboratório de estudos dedicado à lógica de programação e aos fundamentos do JavaScript Vanilla.

O projeto reúne **21 miniaplicações interativas** (15 módulos de fundamentos + 6 projetos práticos) desenvolvidas para praticar conceitos essenciais do desenvolvimento Front-End, desde operações matemáticas e estruturas condicionais até manipulação do DOM, gerenciamento de eventos e atualização dinâmica da interface.

A proposta é consolidar os fundamentos da programação por meio de projetos pequenos, progressivos e funcionais, construindo uma base sólida para o desenvolvimento de aplicações web mais complexas.

### 🎯 Objetivos do projeto

- Desenvolver o raciocínio lógico e a capacidade de resolver problemas.
- Praticar JavaScript sem depender de frameworks JavaScript.
- Compreender a manipulação do DOM e o gerenciamento de eventos.
- Trabalhar com arrays, objetos, condições e funções.
- Aplicar conceitos de HTML e CSS em aplicações interativas.
- Registrar a evolução dos estudos por meio de projetos práticos.
- Construir uma base para avançar futuramente para frameworks e aplicações mais complexas.

---

## 🛠 Stack

| Ferramenta | Papel |
|---|---|
| **Vanilla JavaScript (ES6+)** | Linguagem e lógica de todas as páginas |
| **Tailwind CSS v4** | Estilização compilada pela CLI oficial (`@tailwindcss/cli`) |
| **Phosphor Icons** | Ícones da interface (versão fixada) |
| **GitHub Pages** | Hospedagem estática da raiz do repositório (branch `main`, `/(root)`) |

Não há React, Vue ou qualquer framework de UI.

---

## 📂 Estrutura de pastas

```text
LogicJS.Lab/
├── index.html                     # Hub (menu principal)
├── fundamentos/                   # trilha de 00 a 14
│   ├── 01-variaveis/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── README.md
│   └── ...                        # até 14-classes-poo
├── projetos/                      # 6 mini-projetos
│   ├── calculadora/
│   ├── color-changer/
│   ├── counter/
│   ├── jogo-do-clique/
│   ├── reviews/
│   └── task-manager/
├── shared/
│   ├── logger.js                  # utilitário global LogJS
│   └── styles/
│       ├── main.css               # entrada do Tailwind CSS v4 + @theme
│       └── styles.css             # CSS compilado (npm run css:build)
├── tests/                         # testes com o runner nativo do Node (node --test)
├── docs/screenshots/              # capturas desktop e mobile dos módulos
├── .github/workflows/ci.yml        # lint + testes + build do CSS
├── img/                           # favicons SVG dos módulos e avatar
│
├── eslint.config.js
├── package.json
└── README.md
```

Cada módulo/projeto é independente: `index.html` + seus próprios arquivos na mesma pasta. Quando a lógica pura é testável, ela fica em `logic.js` (carregado antes do `script.js` no navegador e importado pelos testes).

---

## 🖼️ Preview

Capturas reais geradas em `docs/screenshots/` (desktop 1440×900 e mobile 390×844, sem overflow horizontal).

| Módulo | Desktop | Mobile |
|---|---|---|
| **Hub principal** | <img src="./docs/screenshots/hub-desktop.png" width="420" alt="Hub principal (desktop)"> | <img src="./docs/screenshots/hub-mobile.png" width="180" alt="Hub principal (mobile)"> |
| **Calculadora** | <img src="./docs/screenshots/calculadora-desktop.png" width="420" alt="Calculadora (desktop)"> | <img src="./docs/screenshots/calculadora-mobile.png" width="180" alt="Calculadora (mobile)"> |
| **Task Manager** | <img src="./docs/screenshots/task-manager-desktop.png" width="420" alt="Task Manager (desktop)"> | <img src="./docs/screenshots/task-manager-mobile.png" width="180" alt="Task Manager (mobile)"> |
| **Tabela Verdade** | <img src="./docs/screenshots/tabela-verdade-desktop.png" width="420" alt="Tabela Verdade (desktop)"> | <img src="./docs/screenshots/tabela-verdade-mobile.png" width="180" alt="Tabela Verdade (mobile)"> |
| **Jogo do Clique** | <img src="./docs/screenshots/jogo-do-clique-desktop.png" width="420" alt="Jogo do Clique (desktop)"> | <img src="./docs/screenshots/jogo-do-clique-mobile.png" width="180" alt="Jogo do Clique (mobile)"> |

---

## 🧩 Fundamentos (trilha 00 a 14)

Rotas: `/fundamentos/<slug>/`

| # | Módulo | Slug | Conceito principal |
|---|---|---|---|
| 00 | Hello World | [`00-hello-world`](./fundamentos/00-hello-world/) | Primeiro código, console e DOM |
| 01 | Variáveis | [`01-variaveis`](./fundamentos/01-variaveis/) | `var`, `let`, `const`, escopo e reatribuição |
| 02 | Tipos Primitivos | [`02-tipos-primitivos`](./fundamentos/02-tipos-primitivos/) | `typeof`, `String`, `Number`, `Boolean`, `null` e `undefined` |
| 03 | Operadores Lógicos | [`03-operadores-logicos`](./fundamentos/03-operadores-logicos/) | Aritmética, comparação e `AND`, `OR`, `NOT` |
| 04 | Tabela Verdade | [`04-tabela-verdade`](./fundamentos/04-tabela-verdade/) | `&&`, `||`, `!` e tabela verdade interativa |
| 05 | Estruturas Condicionais | [`05-estruturas-condicionais`](./fundamentos/05-estruturas-condicionais/) | `if/else`, `else if` e `switch case` |
| 06 | Estruturas de Repetição | [`06-estruturas-repeticao`](./fundamentos/06-estruturas-repeticao/) | `for` e `while` |
| 07 | Funções | [`07-funcoes`](./fundamentos/07-funcoes/) | Parâmetros, retorno e reutilização |
| 08 | Arrays | [`08-arrays`](./fundamentos/08-arrays/) | `push`, `pop`, `unshift`, `shift` e `forEach` |
| 09 | Estrutura de Dados | [`09-estrutura-dados`](./fundamentos/09-estrutura-dados/) | Arrays de objetos, validação e renderização |
| 10 | Manipulação DOM | [`10-manipulacao-dom`](./fundamentos/10-manipulacao-dom/) | Seleção, estilos, teclado e tempo real |
| 11 | Consumo de API | [`11-consumo-api`](./fundamentos/11-consumo-api/) | Fetch API, Promises, `async/await` e erros |
| 12 | Armazenamento Local | [`12-armazenamento-local`](./fundamentos/12-armazenamento-local/) | `localStorage`, JSON e CRUD no Front-end |
| 13 | ES6 Moderno | [`13-es6-moderno`](./fundamentos/13-es6-moderno/) | Desestruturação, spread/rest, `?.`, `??` e templates |
| 14 | Classes & POO | [`14-classes-poo`](./fundamentos/14-classes-poo/) | `class`, campos privados, getters e encapsulamento |

## 🚀 Projetos práticos (6)

Rotas: `/projetos/<nome>/`

| Projeto | Rota | Conceitos principais |
|---|---|---|
| **Calculadora** | [`/projetos/calculadora/`](./projetos/calculadora/) | Validação de expressões e avaliador próprio (sem `eval`) |
| **Color Changer** | [`/projetos/color-changer/`](./projetos/color-changer/) | Manipulação do DOM e estilos via eventos |
| **Counter** | [`/projetos/counter/`](./projetos/counter/) | Estado simples e atualização da interface |
| **Jogo do Clique** | [`/projetos/jogo-do-clique/`](./projetos/jogo-do-clique/) | Eventos de mouse e posicionamento absoluto |
| **Reviews** | [`/projetos/reviews/`](./projetos/reviews/) | Arrays de objetos, índices e aleatoriedade |
| **Task Manager** | [`/projetos/task-manager/`](./projetos/task-manager/) | POO, filtros, validação e persistência em `localStorage` |

---

## 🔐 Segurança

As páginas aplicam um conjunto de práticas defensivas compatíveis com a execução estática no navegador.

### Content Security Policy (CSP)

Todos os 22 HTMLs possuem uma meta tag de CSP no `<head>`, restringindo as origens permitidas:

- `script-src`: apenas scripts do próprio site (sem CDN e sem `eval`).
- `style-src` / `font-src`: o próprio site e o CDN dos ícones Phosphor.
- `img-src`: o próprio site, dados embutidos e o serviço de imagens placeholder.
- `connect-src`: o próprio site e, no `consumo-api`, as APIs externas.
- `object-src 'none'`, `base-uri 'self'` e `form-action 'self'`.

### Proteção contra XSS

- Os dados de usuário **não são interpolados em `innerHTML`**.
- Cards e resultados são montados com `document.createElement()` e preenchidos com `.textContent`.
- A renderização de listas em `estrutura-dados`, `arrays`, `estruturas-condicionais` e `armazenamento-local` segue esse padrão.

### Validador matemático customizado

- A calculadora **não usa `eval()` nem `Function()`**.
- A expressão passa por uma allowlist estrita (apenas dígitos, `+`, `-`, `*`, `/`, `.` e espaços) e é resolvida por um avaliador próprio, com precedência de operadores, sinal unário e tratamento de divisão por zero.
- Entradas inválidas exibem `Erro` no display e abortam o cálculo.

### Validação de entrada

- E-mail com regex simples; nome obrigatório e limitado.
- Idade inteira entre 1 e 120 (`Number.isInteger`).
- Conversões numéricas verificadas com `Number.isFinite()` e `Number.isNaN()`.
- Campos vazios ou não numéricos são rejeitados antes de qualquer cálculo.

### Sem handlers inline

- Nenhum `onclick=""` no HTML.
- Os eventos são registrados com `addEventListener()` no JavaScript.
- Todos os botões possuem `type="button"`.

---

## 🧠 Conceitos praticados

**Lógica de programação**
- Variáveis e tipos de dados.
- Operadores aritméticos e lógicos.
- Estruturas condicionais.
- Funções e parâmetros.
- Loops e iteração.

**JavaScript e DOM**
- Seleção e manipulação de elementos.
- Event listeners e eventos de interação.
- Atualização dinâmica do conteúdo.
- Arrays e objetos.
- Índices e navegação entre dados.
- Controle de estado simples.
- Criação segura de elementos com `createElement` e `textContent`.

**Persistência de dados**
- Web Storage API (`localStorage`).
- Serialização e desserialização com `JSON.stringify` e `JSON.parse`.
- CRUD no Front-end e estado que sobrevive ao recarregamento.

**Desenvolvimento Front-End**
- Estruturação com HTML5.
- Estilização com Tailwind CSS v4.
- Organização de arquivos e camada compartilhada.
- Arquitetura Multi-Page estática.
- Separação entre estrutura, estilo e comportamento.

---

## ▶️ Como executar localmente

Requer **Node.js** e **npm** instalados.

```bash
npm install       # instala as dependências

npm run css:build # compila o Tailwind em shared/styles/styles.css
npm run css:watch # recompila automaticamente durante o desenvolvimento
```

### Qualidade e testes

```bash
npm run lint         # ESLint (flat config)
npm run format       # Prettier
npm run format:check # verifica a formatação
npm test             # node --test (lógica pura da calculadora, storage e task manager)
```

O CSS compilado é versionado, então o site funciona sem build. Para navegar, sirva a raiz do repositório com qualquer servidor estático (ex.: Live Server do VS Code ou `npx serve .`) e abra o `index.html` do Hub. Também é possível abrir `index.html` diretamente no navegador: todos os caminhos são relativos e os scripts são clássicos.

---

## ☁️ Deploy (GitHub Pages)

O site é 100% estático e é publicado diretamente da branch `main`, da raiz do repositório (`/(root)`), sem workflow de Actions. O CSS do Tailwind já é versionado em `shared/styles/styles.css`: rode `npm run css:build` quando mudar classes ou o tema e faça push.

> Em repositório de projeto (`usuario.github.io/repo`), todos os caminhos são relativos (`./` e `../../`), o que mantém CSS, favicons e scripts funcionando no subdiretório do Pages.

---

## 🗺️ Roadmap

- [x] Trilha de fundamentos (00 a 14) e 6 projetos práticos.
- [x] Tema centralizado, camada compartilhada de logs e CSP em todas as páginas.
- [x] Lint, formatação e testes automatizados com CI no GitHub Actions.
- [x] Preview visual desktop/mobile.
- [ ] Extrair o boilerplate de `<head>` repetido entre as páginas.
- [ ] Tipagem via JSDoc (`// @ts-check`) e testes de UI com Playwright.
- [ ] Auditoria de acessibilidade (Lighthouse/axe).

---

## 🤝 Contribuição

Contribuições são bem-vindas. Para propor algo:

1. Faça um fork e crie uma branch descritiva (`feat/minha-melhoria`).
2. Rode `npm install`, `npm run lint` e `npm test` antes de abrir o PR.
3. Descreva a mudança e envie um Pull Request para a `main`.

---

## 📄 Licença

Distribuído sob a licença **MIT**. Veja [`LICENSE`](./LICENSE) para os detalhes.

---

## 👨‍💻 Autor

Desenvolvido por **Davi Ferreira** como parte da jornada de aprendizado em desenvolvimento Front-End.

<p>
  <a href="https://github.com/Dferreiraz">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
  </a>
  <a href="https://br.linkedin.com/in/davirobertoferreira">
    <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
  </a>
</p>
