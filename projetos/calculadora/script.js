const display = document.getElementById('display');
let expressao = '';

// Validação e avaliação vêm do núcleo puro (projetos/calculadora/logic.js).
const { validarExpressao, avaliarExpressao } = window.CalcLogic;

function adicionarNumero(numero) {
    if (display.innerText === '0' || display.innerText === 'Erro') {
        display.innerText = numero;
        expressao = numero;
    } else {
        display.innerText += numero;
        expressao += numero;
    }
}

function adicionarOperador(operador) {
    // Evita começar a expressão com um operador que não seja o sinal negativo
    if (expressao === '' && operador !== '-') return;

    const ultimoChar = expressao.slice(-1);

    // Evita operadores duplicados
    if (['+', '-', '*', '/'].includes(ultimoChar)) {
        expressao = expressao.slice(0, -1) + operador;
        display.innerText = expressao;
    } else {
        expressao += operador;
        display.innerText += operador;
    }
}

function limparDisplay() {
    display.innerText = '0';
    expressao = '';
}

function deletarUltimo() {
    if (expressao.length > 0) {
        expressao = expressao.slice(0, -1);
        display.innerText = expressao || '0';
    }
}

function calcular() {
    try {
        const expressaoCalculo = expressao.trim();

        // 1) Validação estrita por regex (allowlist de caracteres)
        if (!validarExpressao(expressaoCalculo)) {
            throw new Error('Expressão inválida');
        }

        // 2) Cálculo com avaliador próprio, sem execução dinâmica de código
        let resultado = avaliarExpressao(expressaoCalculo);

        if (!Number.isFinite(resultado)) {
            throw new Error('Resultado inválido');
        }

        // Arredonda para evitar problemas de ponto flutuante
        resultado = Math.round(resultado * 100000000) / 100000000;

        display.innerText = resultado.toString();
        expressao = resultado.toString();
    } catch {
        display.innerText = 'Erro';
        expressao = '';
    }
}

// Liga os botões aos eventos (sem onclick inline, compatível com CSP)
document.querySelectorAll('[data-number]').forEach((btn) => {
    btn.addEventListener('click', () => adicionarNumero(btn.dataset.number));
});

document.querySelectorAll('[data-operator]').forEach((btn) => {
    btn.addEventListener('click', () => adicionarOperador(btn.dataset.operator));
});

document.getElementById('btn-clear').addEventListener('click', limparDisplay);
document.getElementById('btn-delete').addEventListener('click', deletarUltimo);
document.getElementById('btn-equals').addEventListener('click', calcular);
