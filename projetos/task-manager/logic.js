// Núcleo de domínio do Task Manager: Tarefa e GerenciadorTarefas.
// Sem dependência de DOM. No navegador: window.TaskLogic; no Node: module.exports.
(function (root) {
    "use strict";

    const STORAGE_KEY = "logicjs_tasks_v1";

    function gerarId() {
        return (
            globalThis.crypto?.randomUUID?.() ??
            `t-${Date.now()}-${Math.random().toString(16).slice(2)}`
        );
    }

    class Tarefa {
        #id;
        #titulo;
        #prioridade;
        #concluida;
        #criadaEm;

        constructor({
            id = gerarId(),
            titulo,
            prioridade = "media",
            concluida = false,
            criadaEm = Date.now(),
        } = {}) {
            const tituloLimpo = String(titulo ?? "").trim();
            if (!tituloLimpo) throw new Error("O título da tarefa não pode ficar vazio.");

            this.#id = String(id);
            this.#titulo = tituloLimpo;
            this.#prioridade = ["alta", "media", "baixa"].includes(prioridade)
                ? prioridade
                : "media";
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
        #filtro = "todas";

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
                // Armazenamento indisponível (modo privado, restrições de file://, Node etc.).
            }
        }

        static carregar() {
            try {
                const bruto = localStorage.getItem(STORAGE_KEY) ?? "[]";
                const dados = JSON.parse(bruto);
                const lista = Array.isArray(dados) ? dados : [];
                const tarefas = lista.map((item) => new Tarefa(item ?? {}));
                return new GerenciadorTarefas(tarefas);
            } catch {
                return new GerenciadorTarefas([]);
            }
        }
    }

    const api = { STORAGE_KEY, Tarefa, GerenciadorTarefas };
    root.TaskLogic = api;

    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    }
})(globalThis);
