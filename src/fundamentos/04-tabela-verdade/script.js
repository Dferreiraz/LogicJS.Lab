// Tabela verdade interativa: A e B alternáveis + operador lógico selecionável.
// Linhas e passos são criados com createElement/textContent (sem innerHTML).

const btnA = document.getElementById('toggle-a');
const btnB = document.getElementById('toggle-b');
const selectOperador = document.getElementById('operador');
const expressao = document.getElementById('expressao');
const corpoTabela = document.getElementById('corpo-tabela');
const passoAPasso = document.getElementById('passo-a-passo');

const estado = { a: true, b: true, operador: '&&' };

const OPERADORES = {
    '&&': { nome: 'AND', avaliar: (a, b) => a && b },
    '||': { nome: 'OR', avaliar: (a, b) => a || b },
    '!': { nome: 'NOT', avaliar: (a) => !a },
};

const BASE_BOTAO = 'w-full bg-bg-primary border rounded-lg p-3 text-left font-bold transition-all flex items-center justify-between';

// Combinações possíveis de entrada para o operador atual.
function combinacoes(operador) {
    return operador === '!'
        ? [[true], [false]]
        : [[true, true], [true, false], [false, true], [false, false]];
}

function renderControles() {
    btnA.className = `${BASE_BOTAO} ${estado.a ? 'border-green-500/50 text-green-400' : 'border-red-500/50 text-red-400'}`;
    btnA.querySelector('span').textContent = `A = ${estado.a}`;

    btnB.className = `${BASE_BOTAO} ${estado.b ? 'border-green-500/50 text-green-400' : 'border-red-500/50 text-red-400'} ${estado.operador === '!' ? 'opacity-50 cursor-not-allowed' : ''}`;
    btnB.querySelector('span').textContent = `B = ${estado.b}`;
    btnB.disabled = estado.operador === '!';
}

function renderTabela() {
    corpoTabela.replaceChildren();
    const operador = estado.operador;

    for (const combinacao of combinacoes(operador)) {
        const [a, b] = combinacao;
        const resultado = OPERADORES[operador].avaliar(a, b);
        const atual = operador === '!'
            ? a === estado.a
            : a === estado.a && b === estado.b;

        const tr = document.createElement('tr');
        tr.className = atual
            ? 'bg-accent/10 text-accent font-bold'
            : 'text-slate-300 border-b border-border-color/50';

        const valores = operador === '!' ? [a, '—', resultado] : [a, b, resultado];
        for (const valor of valores) {
            const td = document.createElement('td');
            td.className = 'py-2 px-2';
            td.textContent = String(valor);
            tr.appendChild(td);
        }

        corpoTabela.appendChild(tr);
    }
}

function renderPassos() {
    const operador = estado.operador;
    const resultado = OPERADORES[operador].avaliar(estado.a, estado.b);

    expressao.textContent = operador === '!' ? '!A' : `A ${operador} B`;
    passoAPasso.replaceChildren();

    const linhas = [
        `1. Entradas: A = ${estado.a}, B = ${estado.b}`,
        operador === '!'
            ? `2. Substituindo: !${estado.a}`
            : `2. Substituindo: ${estado.a} ${operador} ${estado.b}`,
        `3. Resultado: ${resultado} (${OPERADORES[operador].nome})`,
    ];

    for (const [indice, linha] of linhas.entries()) {
        const p = document.createElement('p');
        p.className = indice === 2 ? 'text-accent font-bold' : 'text-slate-300';
        p.textContent = linha;
        passoAPasso.appendChild(p);
    }
}

function renderTudo() {
    renderControles();
    renderTabela();
    renderPassos();
}

btnA.addEventListener('click', () => {
    estado.a = !estado.a;
    renderTudo();
});

btnB.addEventListener('click', () => {
    if (estado.operador === '!') return;
    estado.b = !estado.b;
    renderTudo();
});

selectOperador.addEventListener('change', () => {
    estado.operador = selectOperador.value;
    renderTudo();
});

renderTudo();
