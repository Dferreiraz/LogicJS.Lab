const test = require("node:test");
const assert = require("node:assert/strict");

const { Tarefa, GerenciadorTarefas } = require("../projetos/task-manager/logic.js");

test("Tarefa rejeita título vazio e normaliza prioridade inválida", () => {
    assert.throws(() => new Tarefa({ titulo: "   " }), /não pode ficar vazio/);

    const tarefa = new Tarefa({ titulo: "  Estudar  ", prioridade: "urgente" });
    assert.equal(tarefa.titulo, "Estudar");
    assert.equal(tarefa.prioridade, "media");
});

test("Tarefa alterna status e serializa com toJSON", () => {
    const tarefa = new Tarefa({ id: "1", titulo: "A", prioridade: "alta", criadaEm: 1000 });

    assert.equal(tarefa.concluida, false);
    assert.equal(tarefa.alternarStatus(), true);
    assert.deepEqual(tarefa.toJSON(), {
        id: "1",
        titulo: "A",
        prioridade: "alta",
        concluida: true,
        criadaEm: 1000,
    });
});

test("GerenciadorTarefas calcula resumo e aplica filtros", () => {
    const gerenciador = new GerenciadorTarefas([
        new Tarefa({ id: "1", titulo: "pendente" }),
        new Tarefa({ id: "2", titulo: "feita", concluida: true }),
    ]);

    assert.deepEqual(gerenciador.resumo, { total: 2, concluidas: 1, pendentes: 1 });
    assert.equal(gerenciador.filtrar("pendentes").length, 1);
    assert.equal(gerenciador.filtrar("concluidas").length, 1);
    assert.equal(gerenciador.filtrar("todas").length, 2);
    assert.equal(gerenciador.filtroAtual, "todas");
});

test("GerenciadorTarefas remove concluídas e retorna quantas saíram", () => {
    const gerenciador = new GerenciadorTarefas([
        new Tarefa({ id: "1", titulo: "a", concluida: true }),
        new Tarefa({ id: "2", titulo: "b" }),
        new Tarefa({ id: "3", titulo: "c", concluida: true }),
    ]);

    assert.equal(gerenciador.limparConcluidas(), 2);
    assert.deepEqual(
        gerenciador.tarefas.map(({ id }) => id),
        ["2"]
    );
});
