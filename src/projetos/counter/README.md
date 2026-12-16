# 🔢 Counter

<p align="center">
  <strong>Contador interativo desenvolvido com JavaScript</strong><br>
  <em>Front-End • JavaScript Vanilla • Projeto de estudo</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-yellow?style=flat&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Status-Em%20desenvolvimento-orange" alt="Status">
</p>

---

## 💻 Sobre o projeto

O **Counter** é um projeto desenvolvido com HTML, CSS e JavaScript para praticar os fundamentos da lógica de programação e a manipulação do DOM.

A aplicação consiste em um contador interativo que permite modificar um valor numérico por meio de ações do usuário, trabalhando conceitos como variáveis, eventos e atualização dinâmica da interface.

### 🎯 Objetivos do projeto

- Praticar a lógica de programação com JavaScript.
- Trabalhar com variáveis e operações matemáticas.
- Manipular elementos do DOM.
- Implementar eventos de clique.
- Atualizar valores dinamicamente na interface.
- Compreender a integração entre HTML, CSS e JavaScript.

---

## ⚙️ Funcionalidades

- [x] Interface visual de um contador.
- [x] Interação por meio de botões.
- [x] Atualização dinâmica do valor exibido.

---

## 🛠 Tecnologias

- **HTML5** — Estrutura e organização do conteúdo.
- **Tailwind CSS** — Estilização e apresentação visual.
- **JavaScript Vanilla (ES6+)** — Manipulação de arrays, objetos, índices, eventos e DOM.

---

## 🧩 Camada compartilhada

O tema visual vem de [`../../shared/styles/styles.css`](../../shared/styles/styles.css), compilado pelo Tailwind CSS v4 a partir de [`../../shared/styles/main.css`](../../shared/styles/main.css) com `npm run css:build`. Cores e tipografia ficam centralizadas para todo o laboratório.

Os botões são ligados com `addEventListener()` no `script.js`, sem `onclick` inline, e todos usam `type="button"`. Este módulo não usa console virtual, portanto não depende do `LogJS`; o valor do contador é atualizado diretamente no DOM.

---

## 🚀 Como executar o projeto

### 1. Clone o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Entre na pasta do projeto

```bash
cd NOME_DO_REPOSITORIO
```

### 3. Execute a aplicação

Abra o arquivo `index.html` no navegador ou utilize a extensão **Live Server** no Visual Studio Code para executar o projeto localmente.

---

## 📂 Estrutura do projeto

```text
counter/
│
├── index.html
├── script.js
└── README.md
```

---

## 🧠 Conceitos praticados

- Declaração e atualização de variáveis.
- Operadores aritméticos.
- Manipulação do DOM.
- Eventos de clique com `addEventListener()`.
- Atualização dinâmica de conteúdo.
- Controle de estado simples.
- Uso do tema centralizado em `src/shared/styles/main.css` (compilado para `styles.css`).

---

## 👨‍💻 Autor

Desenvolvido por **Davi Roberto de Almeida Ferreira**.

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Dferreiraz)

---

Este projeto faz parte do **LogicJS.Lab**, um laboratório de estudos dedicado à lógica de programação e aos fundamentos do JavaScript Vanilla.