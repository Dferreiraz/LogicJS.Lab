# 🧮 Tabela Verdade

<p align="center">
  <strong>Operadores lógicos && (AND), || (OR) e ! (NOT) na prática</strong><br>
  <em>Front-End • JavaScript Vanilla • Projeto de estudo</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-yellow?style=flat&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Status-Conclu%C3%ADdo-green" alt="Status">
</p>

<p align="center">
  <a href="#-sobre-o-projeto">Sobre</a> •
  <a href="#-funcionalidades">Funcionalidades</a> •
  <a href="#-como-executar-o-projeto">Como executar</a> •
  <a href="#-tecnologias">Tecnologias</a>
  <br>
  <a href="#-estrutura-do-projeto">Estrutura</a> •
  <a href="#-conceitos-praticados">Aprendizados</a> •
  <a href="#-autor">Autor</a>
</p>

---

## 💻 Sobre o projeto

O módulo **Tabela Verdade** transforma a teoria dos operadores lógicos em uma tabela interativa. O usuário alterna as entradas booleanas `A` e `B`, escolhe o operador (`&&`, `||` ou `!`) e vê a tabela completa com a linha atual destacada, além do passo a passo da avaliação.

É a ponte entre o resultado booleano usado em condicionais e a sua representação formal na lógica proposicional.

### 🎯 Objetivos do projeto

- Entender `&&` (AND), `||` (OR) e `!` (NOT).
- Relacionar cada combinação de entradas ao seu resultado.
- Visualizar a diferença entre curto-circuito e avaliação lógica.
- Praticar geração dinâmica de tabelas no DOM.

---

## ⚙️ Funcionalidades

- [x] Alternância das entradas `A` e `B` (`true`/`false`).
- [x] Seleção do operador lógico (`&&`, `||`, `!`).
- [x] Tabela verdade gerada dinamicamente para o operador escolhido.
- [x] Destaque da linha correspondente à combinação atual.
- [x] Passo a passo da avaliação booleana.
- [x] Entrada `B` desabilitada quando o operador é `!` (NOT é unário).

---

## 🛠 Tecnologias

- **HTML5** — Estrutura e organização do conteúdo.
- **Tailwind CSS v4** — Estilização e apresentação visual.
- **JavaScript Vanilla (ES6+)** — Estado booleano, eventos e renderização dinâmica.

---

## 🧩 Camada compartilhada

O tema visual vem de [`../../shared/styles/styles.css`](../../shared/styles/styles.css), compilado pelo Tailwind CSS v4 a partir de [`../../shared/styles/main.css`](../../shared/styles/main.css) com `npm run css:build`. Cores e tipografia ficam centralizadas para todo o laboratório.

Os botões são ligados com `addEventListener()`, sem `onclick` inline, e usam `type="button"` para compatibilidade com a CSP. As linhas da tabela são montadas com `document.createElement()` e `textContent`, sem interpolar dados em `innerHTML`.

---

## 🚀 Como executar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/Dferreiraz/LogicJS.Lab.git
```

### 2. Entre na pasta do projeto

```bash
cd LogicJS.Lab
```

### 3. Execute a aplicação

O CSS compilado já está versionado. Abra [`index.html`](./index.html) no navegador ou utilize a extensão **Live Server** no Visual Studio Code. Para regenerar o CSS após mudanças:

```bash
npm install
npm run css:build
```

---

## 📂 Estrutura do projeto

```text
04-tabela-verdade/
│
├── index.html
├── script.js
└── README.md
```

---

## 🧠 Conceitos praticados

**Lógica booleana**
- `&&` (AND), `||` (OR) e `!` (NOT).
- Tabela verdade e combinações de entradas.
- Avaliação unária versus binária.

**JavaScript e DOM**
- Estado em objeto (`{ a, b, operador }`).
- Eventos de clique e de mudança (`change`).
- Criação de tabelas com `createElement` e `replaceChildren`.
- Manipulação segura de texto com `textContent`.

**Desenvolvimento Front-End**
- Estruturação com HTML5.
- Estilização com Tailwind CSS.
- Separação entre HTML, JavaScript e a camada compartilhada.

---

## 👨‍💻 Autor

Desenvolvido por **Davi Roberto de Almeida Ferreira**.

<p>
  <a href="https://github.com/Dferreiraz">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
  </a>
  <a href="https://br.linkedin.com/in/davirobertoferreira">
    <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
  </a>
</p>

---

Este projeto faz parte do **LogicJS.Lab**, um laboratório de estudos dedicado à lógica de programação e aos fundamentos do JavaScript Vanilla.
