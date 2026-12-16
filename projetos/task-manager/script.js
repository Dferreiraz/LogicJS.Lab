// Task Manager: POO (Tarefa + GerenciadorTarefas), filtros e persistência em localStorage.
// Toda renderização usa createElement/textContent, sem innerHTML com dados do usuário.

const STORAGE_KEY = 'logicjs_tasks_v1';

const CLASSES_PRIORIDADE = {
    alta: 'bg-red-500/20 text-red-400 border border-red-500/50',
    media: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50',
    baixa: 'bg-green-500/20 text-green-400 border border-green-500/50',
};

const LABEL_PRIORIDADE = { alta: 'Alta', media: 'Média', baixa: 'Baixa' };

const CLASSES_FILTRO = {
    ativo: 'px-3 py-2 rounded-lg text-sm font-semibold transition bg-accent text-bg-primary',
    inativo: 'px-3 py-2 rounded-lg text-sm font-semibold transition bg-bg-secondary border border-border-color text-text-secondary hover:border-accent',
};

const CLASSES_CHECK = {
    feita: 'shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition bg-green-500/20 border-green-500/50 text-green-400',
    pendente: 'shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition border-border-color text-transparent hover:border-accent',
};

function gerarId() {
    return globalThis.crypto?.randomUUID?.() ?? `t-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

class Tarefa {
    #id;
    #titulo;
    #prioridade;
    #concluida;
    #criadaEm;

    constructor({ id = gerarId(), titulo, prioridade = 'media', concluida = false, criadaEm = Date.now() } = {}) {
        const tituloLimpo = String(titulo ?? '').trim();
        if (!tituloLimpo) throw new Error('O título da tarefa não pode ficar vazio.');

        this.#id = String(id);
        this.#titulo = tituloLimpo;
        this.#prioridade = ['alta', 'media', 'baixa'].includes(prioridade) ? prioridade : 'media';
        this.#concluida = Boolean(concluida);
        this.#criadaEm = Number.isFinite(criadaEm) ? criadaEm : Date.now();
    }

    get id() {
        return this.#id;
    }

    get titulo() {
        return this.#titulo;
    }

    get prioridade() {
        return this.#prioridade;
    }

    get concluida() {
        return this.#concluida;
    }

    get criadaEm() {
        return this.#criadaEm;
    }

    alternarStatus() {
        this.#concluida = !this.#concluida;
        return this.#concluida;
    }

    toJSON() {
        return {
            id: this.#id,
            titulo: this.#titulo,
            prioridade: this.#prioridade,
            concluida: this.#concluida,
            criadaEm: this.#criadaEm,
        };
    }
}

class GerenciadorTarefas {
    #tarefas;
    #filtro = 'todas';

    constructor(tarefas = []) {
        this.#tarefas = tarefas;
    }

    get tarefas() {
        return [...this.#tarefas];
    }

    get filtroAtual() {
        return this.#filtro;
    }

    get resumo() {
        const total = this.#tarefas.length;
        const concluidas = this.#tarefas.filter(({ concluida }) => concluida).length;
        return { total, concluidas, pendentes: total - concluidas };
    }

    adicionar({ titulo, prioridade }) {
        const tarefa = new Tarefa({ titulo, prioridade });
        this.#tarefas = [...this.#tarefas, tarefa];
        this.#salvar();
        return tarefa;
    }

    filtrar(filtro = this.#filtro) {
        this.#filtro = filtro;

        const criterios = {
            pendentes: ({ concluida }) => !concluida,
            concluidas: ({ concluida }) => concluida,
        };
        const criterio = criterios[filtro];

        return criterio ? this.#tarefas.filter(criterio) : [...this.#tarefas];
    }

    alternarConclusao(id) {
        this.#tarefas = this.#tarefas.map((tarefa) => {
            if (tarefa.id !== id) return tarefa;
            tarefa.alternarStatus();
            return tarefa;
        });
        this.#salvar();
    }

    remover(id) {
        this.#tarefas = this.#tarefas.filter((tarefa) => tarefa.id !== id);
        this.#salvar();
    }

    limparConcluidas() {
        const totalAntes = this.#tarefas.length;
        this.#tarefas = this.#tarefas.filter(({ concluida }) => !concluida);
        this.#salvar();
        return totalAntes - this.#tarefas.length;
    }

    #salvar() {
        try {
            const dados = this.#tarefas.map((tarefa) => tarefa.toJSON());
            localStorage.setItem(STORAGE_KEY, JSON.stringify(dados));
        } catch {
            // Armazenamento indisponível (modo privado, restrições de file:// etc.).
        }
    }

    static carregar() {
        try {
            const bruto = localStorage.getItem(STORAGE_KEY) ?? '[]';
            const dados = JSON.parse(bruto);
            const lista = Array.isArray(dados) ? dados : [];
            const tarefas = lista.map((item) => new Tarefa(item ?? {}));
            return new GerenciadorTarefas(tarefas);
        } catch {
            return new GerenciadorTarefas([]);
        }
    }
}

const gerenciador = GerenciadorTarefas.carregar();

const form = document.getElementById('form-tarefa');
const inputTitulo = document.getElementById('input-titulo');
const selectPrioridade = document.getElementById('select-prioridade');
const erroForm = document.getElementById('erro-form');
const statTotal = document.getElementById('stat-total');
const statPendentes = document.getElementById('stat-pendentes');
const statConcluidas = document.getElementById('stat-concluidas');
const btnLimparConcluidas = document.getElementById('btn-limpar-concluidas');
const lista = document.getElementById('lista-tarefas');
const listaVazia = document.getElementById('lista-vazia');
const feedback = document.getElementById('feedback');

function criarItem(tarefa) {
    const item = document.createElement('li');
    item.className = 'bg-bg-secondary border border-border-color rounded-xl p-4 flex items-start gap-3';

    const botaoStatus = document.createElement('button');
    botaoStatus.type = 'button';
    botaoStatus.className = tarefa.concluida ? CLASSES_CHECK.feita : CLASSES_CHECK.pendente;
    botaoStatus.setAttribute('aria-label', tarefa.concluida ? 'Marcar como pendente' : 'Marcar como concluída');
    const iconeCheck = document.createElement('i');
    iconeCheck.className = 'ph ph-check';
    botaoStatus.appendChild(iconeCheck);
    botaoStatus.addEventListener('click', () => {
        gerenciador.alternarConclusao(tarefa.id);
        renderTudo();
    });

    const conteudo = document.createElement('div');
    conteudo.className = 'flex-1 min-w-0';

    const titulo = document.createElement('p');
    titulo.className = tarefa.concluida ? 'break-words text-text-secondary line-through' : 'break-words';
    titulo.textContent = tarefa.titulo;

    const meta = document.createElement('div');
    meta.className = 'flex flex-wrap items-center gap-2 mt-2 text-xs';

    const badge = document.createElement('span');
    badge.className = `px-2 py-0.5 rounded-full font-semibold ${CLASSES_PRIORIDADE[tarefa.prioridade]}`;
    badge.textContent = LABEL_PRIORIDADE[tarefa.prioridade];

    const data = document.createElement('span');
    data.className = 'text-text-secondary';
    data.textContent = new Date(tarefa.criadaEm).toLocaleString('pt-BR');

    meta.append(badge, data);
    conteudo.append(titulo, meta);

    const botaoRemover = document.createElement('button');
    botaoRemover.type = 'button';
    botaoRemover.className = 'shrink-0 p-2 rounded-lg text-text-secondary hover:text-red-400 hover:bg-red-500/10 transition';
    botaoRemover.setAttribute('aria-label', `Remover tarefa: ${tarefa.titulo}`);
    const iconeRemover = document.createElement('i');
    iconeRemover.className = 'ph ph-trash';
    botaoRemover.appendChild(iconeRemover);
    botaoRemover.addEventListener('click', () => {
        gerenciador.remover(tarefa.id);
        renderTudo(`Tarefa "${tarefa.titulo}" removida.`);
    });

    item.append(botaoStatus, conteudo, botaoRemover);
    return item;
}

function renderResumo() {
    const { total, pendentes, concluidas } = gerenciador.resumo;
    statTotal.textContent = total;
    statPendentes.textContent = pendentes;
    statConcluidas.textContent = concluidas;
    btnLimparConcluidas.disabled = concluidas === 0;
}

function renderFiltros() {
    for (const botao of document.querySelectorAll('[data-filtro]')) {
        botao.className = botao.dataset.filtro === gerenciador.filtroAtual
            ? CLASSES_FILTRO.ativo
            : CLASSES_FILTRO.inativo;
    }
}

function renderLista() {
    const tarefas = gerenciador.filtrar();
    lista.replaceChildren(...tarefas.map(criarItem));
    listaVazia.classList.toggle('hidden', tarefas.length > 0);
}

function renderTudo(mensagem = '') {
    renderResumo();
    renderFiltros();
    renderLista();
    feedback.textContent = mensagem;
}

form.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const titulo = inputTitulo.value.trim();

    if (!titulo) {
        erroForm.textContent = 'Digite um título para a tarefa.';
        erroForm.classList.remove('hidden');
        inputTitulo.focus();
        return;
    }

    erroForm.classList.add('hidden');
    const tarefa = gerenciador.adicionar({ titulo, prioridade: selectPrioridade.value });
    inputTitulo.value = '';
    inputTitulo.focus();
    renderTudo(`Tarefa "${tarefa.titulo}" adicionada.`);
});

inputTitulo.addEventListener('input', () => erroForm.classList.add('hidden'));

for (const botao of document.querySelectorAll('[data-filtro]')) {
    botao.addEventListener('click', () => {
        gerenciador.filtrar(botao.dataset.filtro);
        renderTudo();
    });
}

btnLimparConcluidas.addEventListener('click', () => {
    const removidas = gerenciador.limparConcluidas();
    renderTudo(removidas > 0 ? `${removidas} tarefa(s) concluída(s) removida(s).` : 'Nenhuma tarefa concluída para remover.');
});

renderTudo();
