# 🎯 Jogo do Clique — Tempo de Reação

<p align="center">
  <strong>Um jogo interativo para testar a velocidade de reação</strong><br>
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

O **Jogo do Clique — Tempo de Reação** é um projeto desenvolvido com HTML5, CSS3 e JavaScript Vanilla, com o objetivo de praticar lógica de programação e conceitos fundamentais do desenvolvimento Front-End.

O desafio consiste em clicar em um quadrado verde assim que ele aparecer na tela. O elemento surge em posições aleatórias, e o jogo mede o tempo que o jogador leva para reagir.

Além de proporcionar uma experiência interativa, o projeto permite explorar eventos, temporizadores, cálculos de tempo e manipulação dinâmica dos elementos da página.

### 🎯 Objetivos do projeto

- Praticar lógica de programação com JavaScript.
- Trabalhar com eventos de interação do usuário.
- Manipular elementos e estilos por meio do DOM.
- Utilizar temporizadores para controlar a dinâmica do jogo.
- Calcular o tempo de reação em milissegundos.
- Desenvolver uma aplicação simples e interativa.

---

## ⚙️ Funcionalidades

- [x] Exibição de um quadrado verde para interação.
- [x] Posicionamento aleatório do alvo.
- [x] Medição do tempo de reação do jogador.
- [x] Interface simples e leve.
- [x] Interação direta com o mouse.

---

## 🛠 Tecnologias

- **HTML5** — Estrutura e organização do conteúdo.
- **Tailwind CSS** — Estilização e apresentação visual.
- **JavaScript Vanilla (ES6+)** — Manipulação de arrays, objetos, índices, eventos e DOM.

---

## 🧩 Camada compartilhada

O tema visual vem de [`../../shared/styles/styles.css`](../../shared/styles/styles.css), compilado pelo Tailwind CSS v4 a partir de [`../../shared/styles/main.css`](../../shared/styles/main.css) com `npm run css:build`. Cores e tipografia ficam centralizadas para todo o laboratório.

O clique no quadrado é tratado com `addEventListener()` no `script.js`, sem `onclick` inline. Este módulo não usa console virtual, portanto não depende do `LogJS`; o posicionamento e o tempo de reação são atualizados diretamente no DOM.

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

Abra o arquivo `index.html` no navegador ou utilize a extensão **Live Server** no Visual Studio Code para executar o jogo localmente.

---

## 📂 Estrutura do projeto

```text
jogo-do-clique/
│
├── index.html
├── script.js
└── README.md
```

---

## 🧠 Conceitos praticados

**Lógica de programação**
- Geração de posições aleatórias.
- Cálculos com valores de tempo.
- Controle do fluxo de execução.

**JavaScript e DOM**
- Seleção e manipulação de elementos.
- Eventos de clique com `addEventListener()`.
- Temporizadores com `setTimeout`.
- Captura de timestamps para medir intervalos.
- Atualização dinâmica da interface.

**CSS e interface**
- Posicionamento de elementos.
- Organização do espaço de jogo.
- Estilização de elementos interativos.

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