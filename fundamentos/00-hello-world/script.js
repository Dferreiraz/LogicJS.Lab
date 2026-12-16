// Primeiro contato: console.log, seleção de elementos e eventos.
// Os logs também aparecem no console virtual via shared/logger.js (LogJS).

const inputNome = document.getElementById('input-nome');
const saudacao = document.querySelector('#saudacao');

const ESTADO_INICIAL = {
    nome: 'Davi',
    saudacao: 'Olá, Davi! Bem-vindo ao LogicJS.Lab.',
};

function nomeAtual() {
    return inputNome.value.trim() || 'visitante';
}

// Manipula o DOM com textContent (nunca innerHTML com dados do usuário).
function saudar() {
    const nome = nomeAtual();
    saudacao.textContent = `Olá, ${nome}! Boas-vindas ao LogicJS.Lab.`;
    LogJS.append('console-output', `Saudação exibida para "${nome}".`);
}

// Simula diferentes saídas de console.log no console virtual.
function testarConsole() {
    const nome = nomeAtual();
    const mensagem = `Olá, ${nome}!`;
    console.log(mensagem);

    LogJS.append('console-output', `--- console.log("${mensagem}") ---`);
    LogJS.append('console-output', `typeof nome -> ${typeof nome}`);
    LogJS.append('console-output', `input.value -> "${inputNome.value}"`);
    LogJS.append('console-output', `document.querySelector('#saudacao') -> <${saudacao.tagName.toLowerCase()}>`);
}

function resetar() {
    inputNome.value = ESTADO_INICIAL.nome;
    saudacao.textContent = ESTADO_INICIAL.saudacao;
    LogJS.clear('console-output', '// Estado inicial restaurado.');
}

// Eventos ligados por addEventListener (sem onclick inline, compatível com a CSP).
document.getElementById('btn-saudar').addEventListener('click', saudar);
document.getElementById('btn-console').addEventListener('click', testarConsole);
document.getElementById('btn-reset').addEventListener('click', resetar);
