# ✅ Task Manager

<p align="center">
  <strong>Gerenciador de tarefas com POO e persistência local</strong><br>
  <em>Front-End • JavaScript Vanilla • Projeto de estudo</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-yellow?style=flat&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Status-Conclu%C3%ADdo-green" alt="Status">
</p>

---

## 💻 Sobre o projeto

O **Task Manager** é um projeto em JavaScript Vanilla para praticar Programação Orientada a Objetos aplicada a uma aplicação completa: criar, filtrar, concluir e remover tarefas, com tudo persistido no `localStorage`.

A modelagem separa responsabilidades: `Tarefa` representa um item (com campos privados e getters) e `GerenciadorTarefas` concentra as operações da coleção e a sincronização com o armazenamento local.

### 🎯 Objetivos do projeto

- Praticar `class`, `constructor`, campos privados (`#`) e `getters`.
- Trabalhar com arrays de objetos e operações imutáveis (`filter`, `map`, spread).
- Validar entradas do usuário antes de criar dados.
- Persistir e restaurar estado com `localStorage` + JSON.
- Renderizar listas com manipulação segura do DOM.

---

## ⚙️ Funcionalidades

- [x] Formulário para criar tarefas com título e prioridade (Alta, Média, Baixa).
- [x] Validação de título vazio com mensagem de erro acessível.
- [x] Resumo dinâmico: Total, Pendentes e Concluídas.
- [x] Filtros por status: Todas, Pendentes e Concluídas.
- [x] Alternar conclusão e remover tarefas individualmente.
- [x] Botão para limpar todas as tarefas concluídas.
- [x] Persistência automática em `localStorage` (`logicjs_tasks_v1`).

---

## 🏗 Arquitetura

```text
Tarefa
├── #id · #titulo · #prioridade · #concluida · #criadaEm
├── getters (id, titulo, prioridade, concluida, criadaEm)
├── alternarStatus()
└── toJSON()

GerenciadorTarefas
├── #tarefas · #filtro
├── adicionar() · filtrar() · alternarConclusao() · remover()
├── limparConcluidas()
├── resumo (getter)
├── #salvar() → localStorage
└── static carregar() ← localStorage
```

---

## 🛠 Tecnologias

- **HTML5** — Estrutura e organização do conteúdo.
- **Tailwind CSS v4** — Estilização e apresentação visual.
- **JavaScript Vanilla (ES6+)** — Classes, arrays, eventos e DOM.
- **Web Storage API** — Persistência no navegador com `localStorage`.

---

## 🧩 Camada compartilhada

O tema visual vem de [`../../shared/styles/styles.css`](../../shared/styles/styles.css), compilado pelo Tailwind CSS v4 a partir de [`../../shared/styles/main.css`](../../shared/styles/main.css) com `npm run css:build`. Cores e tipografia ficam centralizadas para todo o laboratório.

Os eventos são registrados com `addEventListener()` no `script.js`, sem `onclick` inline, e todos os botões usam `type="button"` (exceto o `submit` do formulário). A lista é montada com `createElement()` e `textContent`, sem interpolar dados do usuário em `innerHTML`.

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

> O `localStorage` funciona melhor servindo a página por HTTP (Live Server / GitHub Pages) do que abrindo via `file://`.

---

## 📂 Estrutura do projeto

```text
task-manager/
│
├── index.html
├── script.js
└── README.md
```

---

## 🧠 Conceitos praticados

**Programação Orientada a Objetos**
- Classes com campos privados e `getters`.
- Métodos de instância e métodos estáticos.
- Encapsulamento do estado e serialização com `toJSON()`.

**JavaScript moderno**
- Desestruturação de objetos em parâmetros e callbacks.
- Spread para criar novos arrays/objetos sem mutar os originais.
- Nullish coalescing (`??`) e optional chaining (`?.`).
- `Array.prototype.filter`, `map` e `includes`.

**JavaScript e DOM**
- Criação segura de elementos com `createElement`/`textContent`.
- Delegação de eventos por item e atualização de estado.
- Persistência com `localStorage`, `JSON.stringify` e `JSON.parse`.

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
