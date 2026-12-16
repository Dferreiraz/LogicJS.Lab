# ✨ ES6 Moderno

<p align="center">
  <strong>Desestruturação, spread/rest, ?., ?? e template literals na prática</strong><br>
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

O módulo **ES6 Moderno** é um simulador de perfil/configuração que explora os recursos que mudaram a forma de escrever JavaScript: desestruturação de objetos e arrays, spread/rest (`...`), optional chaining (`?.`), nullish coalescing (`??`) e template literals.

A proposta é comparar comportamentos parecidos, mas diferentes: `??` só usa o fallback para `null`/`undefined`, enquanto `||` também descarta `0` e `''`. O painel mostra os dois resultados lado a lado, além de demonstrar merge imutável de configurações.

### 🎯 Objetivos do projeto

- Diferenciar `??` de `||` em valores opcionais, `0` e strings vazias.
- Acessar propriedades possivelmente nulas com `?.`.
- Clonar e mesclar objetos sem mutar o original com spread.
- Extrair valores com desestruturação de objetos e arrays.
- Compor mensagens com template literals.

---

## ⚙️ Funcionalidades

- [x] Formulário de perfil com campos opcionais (apelido e cidade) e idade `0` válida.
- [x] Comparação lado a lado entre `??` e `||` para apelido e idade.
- [x] Acesso seguro com optional chaining (`endereco?.cidade`, `preferencias?.tema`).
- [x] Merge e clonagem imutável de configuração com `...`.
- [x] Desestruturação de objeto, de array e com rest.
- [x] Prévia formatada com template literals.
- [x] Console virtual com o detalhamento de cada operação (`LogJS`).

---

## 🛠 Tecnologias

- **HTML5** — Estrutura e organização do conteúdo.
- **Tailwind CSS v4** — Estilização e apresentação visual.
- **JavaScript Vanilla (ES6+)** — Recursos modernos da linguagem e manipulação do DOM.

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
13-es6-moderno/
│
├── index.html
├── script.js
└── README.md
```

---

## 🧠 Conceitos praticados

**Recursos modernos (ES6+)**
- Desestruturação de objetos e arrays.
- Spread para clonar/mesclar e rest para agrupar.
- Optional chaining (`?.`).
- Nullish coalescing (`??`) versus OR (`||`).
- Template literals com interpolação.

**JavaScript e DOM**
- Leitura e normalização de campos de formulário.
- Estado em objetos imutáveis.
- Atualização de painel e console virtual.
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
