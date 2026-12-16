# ⭐ Reviews

<p align="center">
  <strong>Aplicação interativa para navegação entre avaliações</strong><br>
  <em>Front-End • JavaScript Vanilla • Projeto de estudo</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-yellow?style=flat&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Status-Em%20desenvolvimento-orange" alt="Status">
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

O **Reviews** é um projeto desenvolvido com HTML, CSS e JavaScript Vanilla para praticar a manipulação de dados e a criação de interfaces interativas.

A aplicação apresenta avaliações organizadas em uma estrutura de dados, permitindo navegar entre diferentes registros e atualizar dinamicamente as informações exibidas na página.

O projeto tem como foco o uso de arrays, objetos, índices e eventos para controlar a navegação entre avaliações.

### 🎯 Objetivos do projeto

- Praticar a manipulação de arrays e objetos em JavaScript.
- Trabalhar com índices para acessar elementos de uma coleção.
- Manipular o DOM para atualizar o conteúdo da página.
- Implementar eventos de interação com o usuário.
- Organizar dados e apresentá-los dinamicamente.
- Compreender a integração entre HTML, CSS e JavaScript.

---

## ⚙️ Funcionalidades

- [x] Exibição de avaliações na interface.
- [x] Navegação entre diferentes avaliações.
- [x] Atualização dinâmica das informações exibidas.
- [x] Manipulação de dados utilizando JavaScript.

---

## 🛠 Tecnologias

- **HTML5** — Estrutura e organização do conteúdo.
- **Tailwind CSS** — Estilização e apresentação visual.
- **JavaScript Vanilla (ES6+)** — Manipulação de arrays, objetos, índices, eventos e DOM.

---

## 🧩 Camada compartilhada

O tema visual vem de [`../../shared/styles/styles.css`](../../shared/styles/styles.css), compilado pelo Tailwind CSS v4 a partir de [`../../shared/styles/main.css`](../../shared/styles/main.css) com `npm run css:build`. Cores e tipografia ficam centralizadas para todo o laboratório.

Os botões de navegação são ligados com `addEventListener()` no `script.js`, sem `onclick` inline. Este módulo não usa console virtual, portanto não depende do `LogJS`; os dados da avaliação são renderizados diretamente no DOM com `textContent`.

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
reviews/
│
├── index.html
├── script.js
└── README.md
```

---

## 🧠 Conceitos praticados

**JavaScript e estruturas de dados**
- Arrays e objetos.
- Acesso a elementos por índices.
- Navegação entre registros.
- Organização e leitura de dados.

**Manipulação do DOM**
- Seleção de elementos HTML.
- Atualização dinâmica de textos e informações.
- Eventos de clique com `addEventListener()`.
- Renderização de conteúdo com JavaScript.
- Uso de `textContent` para inserir dados sem interpretar HTML.

**Desenvolvimento Front-End**
- Estruturação com HTML5.
- Estilização com CSS3.
- Integração entre estrutura, apresentação e comportamento.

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