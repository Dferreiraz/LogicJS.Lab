# 👋 Hello World

<p align="center">
  <strong>Primeiro contato com JavaScript no navegador</strong><br>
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

O módulo **Hello World** é o ponto de entrada da trilha: o primeiro contato com JavaScript executado no navegador. A página mostra como selecionar elementos do DOM, alterar seu conteúdo com `textContent` e reagir a eventos com `addEventListener`.

O console do navegador deixa de ser abstrato: cada ação também aparece em um console virtual na tela, tornando visível o que normalmente ficaria escondido nas ferramentas de desenvolvedor.

### 🎯 Objetivos do projeto

- Entender onde o JavaScript roda (no navegador, a partir do HTML).
- Selecionar elementos com `getElementById` e `querySelector`.
- Alterar conteúdo com `textContent` (de forma segura contra XSS).
- Registrar o primeiro evento de clique com `addEventListener`.
- Observar diferentes saídas de `console.log`.

---

## ⚙️ Funcionalidades

- [x] Campo de nome com valor padrão e saudação personalizada na tela.
- [x] Botão que simula diferentes saídas de `console.log` no console virtual.
- [x] Botão para resetar o estado inicial da página e do console.
- [x] Console virtual alimentado pela camada compartilhada `LogJS`.

---

## 🛠 Tecnologias

- **HTML5** — Estrutura e organização do conteúdo.
- **Tailwind CSS v4** — Estilização e apresentação visual.
- **JavaScript Vanilla (ES6+)** — Seleção de elementos, eventos e manipulação do DOM.

---

## 🧩 Camada compartilhada

O tema visual vem de [`../../shared/styles/styles.css`](../../shared/styles/styles.css), compilado pelo Tailwind CSS v4 a partir de [`../../shared/styles/main.css`](../../shared/styles/main.css) com `npm run css:build`. Cores e tipografia ficam centralizadas para todo o laboratório.

### 🖥️ Console virtual com LogJS

A saída de dados deste módulo usa a API unificada `LogJS`, definida em [`../../shared/logger.js`](../../shared/logger.js) e carregada antes do `script.js`:

```js
LogJS.append('console-output', 'mensagem');
LogJS.append('console-output', 'falha', { type: 'error' });
LogJS.clear('console-output');
```

Os botões são ligados com `addEventListener()`, sem `onclick` inline, e usam `type="button"` para compatibilidade com a CSP.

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
00-hello-world/
│
├── index.html
├── script.js
└── README.md
```

---

## 🧠 Conceitos praticados

**JavaScript e DOM**
- `document.getElementById` e `document.querySelector`.
- `textContent` para atualizar a interface com segurança.
- `addEventListener` para eventos de clique.
- `console.log` e inspeção com `typeof`.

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
