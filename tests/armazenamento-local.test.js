const test = require("node:test");
const assert = require("node:assert/strict");

const { normalizarTarefas } = require("../fundamentos/12-armazenamento-local/logic.js");

function criarGeradorId() {
    let sequencia = 0;
    return () => `gerado-${++sequencia}`;
}

test("normalizarTarefas devolve [] para dados que não são array", () => {
    const gerarId = criarGeradorId();
    assert.deepEqual(normalizarTarefas(null, gerarId), []);
    assert.deepEqual(normalizarTarefas({ texto: "x" }, gerarId), []);
    assert.deepEqual(normalizarTarefas("[]", gerarId), []);
});

test("normalizarTarefas descarta registros corrompidos", () => {
    const gerarId = criarGeradorId();
    const dados = [
        null,
        {},
        { texto: "   " },
        { texto: 5 },
        { id: "a", texto: " ok ", concluida: 1 },
    ];

    assert.deepEqual(normalizarTarefas(dados, gerarId), [
        { id: "a", texto: "ok", concluida: true },
    ]);
});

test("normalizarTarefas regenera IDs ausentes ou duplicados", () => {
    const gerarId = criarGeradorId();
    const dados = [
        { id: "x", texto: "primeira", concluida: false },
        { id: "x", texto: "segunda", concluida: false },
        { texto: "terceira", concluida: false },
    ];

    assert.deepEqual(
        normalizarTarefas(dados, gerarId).map(({ id }) => id),
        ["x", "gerado-1", "gerado-2"]
    );
});
