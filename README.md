<h1 align="center">
  🧪 LogicJS.Lab
</h1>

<p align="center">
  <strong>Laboratório de Lógica de Programação com JavaScript</strong><br>
  <em>Front-End • Vanilla JavaScript ES6+ • Tailwind CSS v4 • GitHub Pages</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black" alt="JavaScript ES6+">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/GitHub_Pages-181717?style=flat&logo=github&logoColor=white" alt="GitHub Pages">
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
| **GitHub Pages** | Hospedagem estática da pasta `src/` via GitHub Actions |

Não há React, Vue ou qualquer framework de UI.

---

## 📂 Estrutura de pastas

```text
LogicJS.Lab/
├── src/
│   ├── index.html                 # Hub (menu principal)
│   ├── fundamentos/               # trilha de 00 a 14
│   │   ├── 01-variaveis/
│   │   │   ├── index.html
│   │   │   ├── script.js
│   │   │   └── README.md
│   │   └── ...                    # até 14-classes-poo
│   ├── projetos/                  # 6 mini-projetos
│   │   ├── calculadora/
│   │   ├── color-changer/
│   │   ├── counter/
│   │   ├── jogo-do-clique/
│   │   └── reviews/
│   ├── shared/
│   │   ├── logger.js              # utilitário global LogJS
│   │   └── styles/
│   │       ├── main.css           # entrada do Tailwind CSS v4 + @theme
│   │       └── styles.css         # CSS compilado (npm run css:build)
│   └── img/                       # favicons SVG dos módulos e avatar
│
├── .github/
│   └── workflows/
│       └── pages.yml              # deploy de src/ no GitHub Pages
│
├── package.json
└── README.md
```

Cada módulo/projeto é independente: `index.html` + seus próprios arquivos na mesma pasta.

---

## 🧩 Fundamentos (trilha 00 a 14)

Rotas: `/fundamentos/<slug>/`

| # | Módulo | Slug | Conceito principal |
|---|---|---|---|
| 00 | Hello World | [`00-hello-world`](./src/fundamentos/00-hello-world/) | Primeiro código, console e DOM |
| 01 | Variáveis | [`01-variaveis`](./src/fundamentos/01-variaveis/) | `var`, `let`, `const`, escopo e reatribuição |
| 02 | Tipos Primitivos | [`02-tipos-primitivos`](./src/fundamentos/02-tipos-primitivos/) | `typeof`, `String`, `Number`, `Boolean`, `null` e `undefined` |
| 03 | Operadores Lógicos | [`03-operadores-logicos`](./src/fundamentos/03-operadores-logicos/) | Aritmética, comparação e `AND`, `OR`, `NOT` |
| 04 | Tabela Verdade | [`04-tabela-verdade`](./src/fundamentos/04-tabela-verdade/) | `&&`, `||`, `!` e tabela verdade interativa |
| 05 | Estruturas Condicionais | [`05-estruturas-condicionais`](./src/fundamentos/05-estruturas-condicionais/) | `if/else`, `else if` e `switch case` |
| 06 | Estruturas de Repetição | [`06-estruturas-repeticao`](./src/fundamentos/06-estruturas-repeticao/) | `for` e `while` |
| 07 | Funções | [`07-funcoes`](./src/fundamentos/07-funcoes/) | Parâmetros, retorno e reutilização |
| 08 | Arrays | [`08-arrays`](./src/fundamentos/08-arrays/) | `push`, `pop`, `unshift`, `shift` e `forEach` |
| 09 | Estrutura de Dados | [`09-estrutura-dados`](./src/fundamentos/09-estrutura-dados/) | Arrays de objetos, validação e renderização |
| 10 | Manipulação DOM | [`10-manipulacao-dom`](./src/fundamentos/10-manipulacao-dom/) | Seleção, estilos, teclado e tempo real |
| 11 | Consumo de API | [`11-consumo-api`](./src/fundamentos/11-consumo-api/) | Fetch API, Promises, `async/await` e erros |
| 12 | Armazenamento Local | [`12-armazenamento-local`](./src/fundamentos/12-armazenamento-local/) | `localStorage`, JSON e CRUD no Front-end |
| 13 | ES6 Moderno | [`13-es6-moderno`](./src/fundamentos/13-es6-moderno/) | Desestruturação, spread/rest, `?.`, `??` e templates |
| 14 | Classes & POO | [`14-classes-poo`](./src/fundamentos/14-classes-poo/) | `class`, campos privados, getters e encapsulamento |

## 🚀 Projetos práticos (5)

Rotas: `/projetos/<nome>/`

| Projeto | Rota | Conceitos principais |
|---|---|---|
| **Calculadora** | [`/projetos/calculadora/`](./src/projetos/calculadora/) | Validação de expressões e avaliador próprio (sem `eval`) |
| **Color Changer** | [`/projetos/color-changer/`](./src/projetos/color-changer/) | Manipulação do DOM e estilos via eventos |
| **Counter** | [`/projetos/counter/`](./src/projetos/counter/) | Estado simples e atualização da interface |
| **Jogo do Clique** | [`/projetos/jogo-do-clique/`](./src/projetos/jogo-do-clique/) | Eventos de mouse e posicionamento absoluto |
| **Reviews** | [`/projetos/reviews/`](./src/projetos/reviews/) | Arrays de objetos, índices e aleatoriedade |
| **Task Manager** | [`/projetos/task-manager/`](./src/projetos/task-manager/) | POO, filtros, validação e persistência em `localStorage` |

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

npm run css:build # compila o Tailwind em src/shared/styles/styles.css
npm run css:watch # recompila automaticamente durante o desenvolvimento
```

O CSS compilado é versionado, então o site funciona sem build. Para navegar, sirva a pasta `src/` com qualquer servidor estático (ex.: Live Server do VS Code ou `npx serve src`) e abra o `index.html` do Hub. Também é possível abrir `src/index.html` diretamente no navegador: todos os caminhos são relativos e os scripts são clássicos.

---

## ☁️ Deploy (GitHub Pages)

O site é 100% estático: o workflow [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) publica a pasta `src/` no GitHub Pages a cada push na `main`, usando `actions/upload-pages-artifact` e `actions/deploy-pages`. Não há bundler nem build de JavaScript; apenas o CSS do Tailwind, que já é versionado em `src/shared/styles/styles.css`.

> Em repositório de projeto (`usuario.github.io/repo`), todos os caminhos são relativos (`./` e `../../`), o que mantém CSS, favicons e scripts funcionando no subdiretório do Pages.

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
