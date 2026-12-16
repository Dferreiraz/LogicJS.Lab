# 🏦 Classes & POO

<p align="center">
  <strong>class, campos privados #, getters e encapsulamento na prática</strong><br>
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

O módulo **Classes & POO** aplica os fundamentos de Programação Orientada a Objetos em JavaScript moderno com uma `ContaBancaria`: campos privados (`#saldo`), construtor com validação, getters, métodos de instância e histórico de transações encapsulado.

O saldo não pode ser alterado diretamente pela interface: toda mudança passa pelos métodos `depositar()` e `sacar()`, que validam valor e saldo suficiente. É o encapsulamento tornando regras de negócio impossíveis de burlar.

### 🎯 Objetivos do projeto

- Declarar e instanciar classes com `class` e `constructor`.
- Proteger estado interno com campos privados (`#`).
- Expor leitura controlada com getters.
- Reutilizar lógica interna em métodos privados.
- Tratar erros de negócio (valor inválido, saldo insuficiente).

---

## ⚙️ Funcionalidades

- [x] Criação de conta com titular e saldo inicial validados.
- [x] Depósito e saque com validação de valor e de saldo.
- [x] Painel com titular e saldo atualizado via getters.
- [x] Histórico de transações com data, tipo, valor e saldo resultante.
- [x] Extrato completo no console virtual (`LogJS`).
- [x] Mensagens de erro em vermelho sem interromper a aplicação.

---

## 🛠 Tecnologias

- **HTML5** — Estrutura e organização do conteúdo.
- **Tailwind CSS v4** — Estilização e apresentação visual.
- **JavaScript Vanilla (ES6+)** — Classes, campos privados e manipulação do DOM.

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
14-classes-poo/
│
├── index.html
├── script.js
└── README.md
```

---

## 🧠 Conceitos praticados

**Programação Orientada a Objetos**
- `class`, `constructor` e instanciação com `new`.
- Campos privados (`#saldo`, `#historico`) e encapsulamento.
- Getters para leitura controlada.
- Métodos públicos e privados.
- Validação de regras de negócio dentro da classe.

**JavaScript e DOM**
- Tratamento de erros com `try/catch` e `throw`.
- Renderização de listas com `createElement` e `textContent`.
- Formatação de moeda com `Intl.NumberFormat`.
- Eventos com `addEventListener`.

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
