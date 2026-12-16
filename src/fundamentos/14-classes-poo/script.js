// POO em JavaScript moderno: class, constructor, campos privados (#),
// getters, métodos de instância e encapsulamento.
// A saída é renderizada no console virtual via shared/logger.js (LogJS).

class ContaBancaria {
    // Campos privados: só a própria classe acessa.
    #titular;
    #saldo;
    #historico;

    constructor(titular, saldoInicial = 0) {
        const titularLimpo = typeof titular === 'string' ? titular.trim() : '';
        if (!titularLimpo) throw new Error('Informe o nome do titular.');
        if (!Number.isFinite(saldoInicial) || saldoInicial < 0) throw new Error('Saldo inicial inválido.');

        this.#titular = titularLimpo;
        this.#saldo = saldoInicial;
        this.#historico = [];

        if (saldoInicial > 0) this.#registrar('Abertura', saldoInicial);
    }

    // Getters expõem leitura controlada, sem permitir escrita direta.
    get titular() {
        return this.#titular;
    }

    get saldo() {
        return this.#saldo;
    }

    get extrato() {
        return [...this.#historico];
    }

    depositar(valor) {
        this.#validarValor(valor);
        this.#saldo += valor;
        this.#registrar('Depósito', valor);
        return this.#saldo;
    }

    sacar(valor) {
        this.#validarValor(valor);
        if (valor > this.#saldo) throw new Error('Saldo insuficiente para o saque.');
        this.#saldo -= valor;
        this.#registrar('Saque', -valor);
        return this.#saldo;
    }

    // Método privado: detalhe interno da classe.
    #validarValor(valor) {
        if (!Number.isFinite(valor) || valor <= 0) {
            throw new Error('O valor deve ser numérico e maior que zero.');
        }
    }

    #registrar(tipo, valor) {
        this.#historico.push({
            tipo,
            valor,
            saldo: this.#saldo,
            data: new Date().toLocaleTimeString('pt-BR'),
        });
    }
}

const inputTitular = document.getElementById('input-titular');
const inputSaldoInicial = document.getElementById('input-saldo-inicial');
const inputValor = document.getElementById('input-valor');
const titularDisplay = document.getElementById('titular-display');
const saldoDisplay = document.getElementById('saldo-display');
const historicoLista = document.getElementById('historico-lista');
const statusOperacao = document.getElementById('status-operacao');

const formatadorMoeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const moeda = (valor) => formatadorMoeda.format(valor);

let conta = new ContaBancaria('Davi Ferreira', 100);

function log(linha, opcoes) {
    LogJS.append('console-output', linha, opcoes);
}

function definirStatus(mensagem, cor) {
    statusOperacao.textContent = mensagem;
    statusOperacao.className = `text-sm ${cor}`;
}

function renderConta() {
    titularDisplay.textContent = conta.titular;
    saldoDisplay.textContent = moeda(conta.saldo);

    historicoLista.replaceChildren();
    const movimentacoes = [...conta.extrato].reverse();

    if (movimentacoes.length === 0) {
        const li = document.createElement('li');
        li.className = 'text-text-secondary italic py-2';
        li.textContent = 'Nenhuma movimentação ainda.';
        historicoLista.appendChild(li);
        return;
    }

    for (const item of movimentacoes) {
        const li = document.createElement('li');
        li.className = 'flex items-center justify-between gap-3 border-b border-border-color/50 py-2';

        const descricao = document.createElement('span');
        descricao.className = 'text-text-secondary';
        descricao.textContent = `${item.tipo} · ${item.data}`;

        const valor = document.createElement('span');
        valor.className = item.valor >= 0 ? 'text-green-400 font-bold' : 'text-red-400 font-bold';
        valor.textContent = `${item.valor >= 0 ? '+' : ''}${moeda(item.valor)}`;

        li.append(descricao, valor);
        historicoLista.appendChild(li);
    }
}

function lerValor() {
    const valor = Number(inputValor.value);
    if (inputValor.value.trim() === '' || !Number.isFinite(valor)) {
        throw new Error('Informe um valor numérico.');
    }
    return valor;
}

function executarOperacao(tipo) {
    try {
        const valor = lerValor();
        if (tipo === 'deposito') {
            conta.depositar(valor);
            log(`Depósito de ${moeda(valor)} realizado. Saldo: ${moeda(conta.saldo)}`);
        } else {
            conta.sacar(valor);
            log(`Saque de ${moeda(valor)} realizado. Saldo: ${moeda(conta.saldo)}`);
        }
        definirStatus('Operação concluída.', 'text-green-400');
    } catch (erro) {
        log(erro.message, { type: 'error' });
        definirStatus(erro.message, 'text-red-400');
    }
    renderConta();
}

function abrirConta() {
    try {
        conta = new ContaBancaria(inputTitular.value, Number(inputSaldoInicial.value));
        LogJS.clear('console-output', '// Nova conta criada.');
        log(`Conta de ${conta.titular} aberta com saldo de ${moeda(conta.saldo)}.`);
        definirStatus('Conta criada com sucesso.', 'text-green-400');
    } catch (erro) {
        log(erro.message, { type: 'error' });
        definirStatus(erro.message, 'text-red-400');
    }
    renderConta();
}

function consultarExtrato() {
    log(`--- Extrato de ${conta.titular} ---`);
    if (conta.extrato.length === 0) log('Nenhuma movimentação.');

    for (const item of conta.extrato) {
        log(`${item.data} · ${item.tipo}: ${moeda(item.valor)} (saldo: ${moeda(item.saldo)})`);
    }
    log(`Saldo atual (getter): ${moeda(conta.saldo)}`);
}

document.getElementById('btn-abrir').addEventListener('click', abrirConta);
document.getElementById('btn-depositar').addEventListener('click', () => executarOperacao('deposito'));
document.getElementById('btn-sacar').addEventListener('click', () => executarOperacao('saque'));
document.getElementById('btn-extrato').addEventListener('click', consultarExtrato);

renderConta();
