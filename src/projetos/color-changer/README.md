# 🎨 Color Changer

<p align="center">
  <strong>Projeto interativo de alteração de cores com JavaScript</strong><br>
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

O **Color Changer** é um projeto desenvolvido com HTML, CSS e JavaScript para praticar os fundamentos da programação e a manipulação do DOM.

A aplicação permite alterar dinamicamente as cores da interface por meio de interações do usuário, demonstrando como o JavaScript pode modificar os estilos de uma página em tempo real.

### 🎯 Objetivos do projeto

- Praticar a manipulação do DOM com JavaScript.
- Trabalhar com eventos de clique.
- Alterar estilos CSS dinamicamente.
- Compreender a interação entre HTML, CSS e JavaScript.
- Desenvolver interfaces simples e interativas.

---

## ⚙️ Funcionalidades

- [x] Interface visual para interação com o usuário.
- [x] Interação por meio de eventos.
- [x] Alteração dinâmica de cores utilizando JavaScript.

---

## 🛠 Tecnologias

- **HTML5** — Estrutura e organização do conteúdo.
- **Tailwind CSS** — Estilização e apresentação visual.
- **JavaScript Vanilla (ES6+)** — Manipulação de arrays, objetos, índices, eventos e DOM.

---

## 🧩 Camada compartilhada

O tema visual vem de [`../../shared/styles/styles.css`](../../shared/styles/styles.css), compilado pelo Tailwind CSS v4 a partir de [`../../shared/styles/main.css`](../../shared/styles/main.css) com `npm run css:build`. Cores e tipografia ficam centralizadas para todo o laboratório.

Os eventos são registrados com `addEventListener()` no `script.js`, sem `onclick` inline. Este módulo não usa console virtual, portanto não depende do `LogJS`; as mudanças de cor e de estado são aplicadas diretamente nos elementos do DOM.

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
color-changer/
│
├── index.html
├── script.js
└── README.md
```

---

## 🧠 Conceitos praticados

- Seleção de elementos do DOM.
- Manipulação de propriedades de estilo.
- Eventos de interação do usuário com `addEventListener()`.
- Integração entre HTML, CSS e JavaScript.
- Atualização dinâmica da interface.
- Separação entre HTML, JavaScript e a camada compartilhada de tema.

---

## 👨‍💻 Autor

Desenvolvido por **Davi Roberto de Almeida Ferreira**.

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Dferreiraz)

---

Este projeto faz parte do **LogicJS.Lab**, um laboratório de estudos dedicado à lógica de programação e aos fundamentos do JavaScript Vanilla.