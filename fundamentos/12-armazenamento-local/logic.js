// Normalização pura dos dados persistidos no localStorage (sem DOM).
// No navegador fica disponível como window.StorageLogic; no Node, via module.exports.
(function (root) {
    "use strict";

    // Recebe o JSON já parseado e devolve um array confiável de tarefas.
    // Descarta registros corrompidos e garante IDs únicos (gera um novo quando preciso).
    function normalizarTarefas(parseado, gerarId) {
        if (!Array.isArray(parseado)) return [];

        const ids = new Set();

        return parseado
            .filter((tarefa) => tarefa && typeof tarefa.texto === "string" && tarefa.texto.trim())
            .map((tarefa) => {
                const idValido = typeof tarefa.id === "string" && tarefa.id && !ids.has(tarefa.id);
                const id = idValido ? tarefa.id : gerarId();

                ids.add(id);

                return {
                    id,
                    texto: tarefa.texto.trim(),
                    concluida: Boolean(tarefa.concluida),
                };
            });
    }

    const api = { normalizarTarefas };
    root.StorageLogic = api;

    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    }
})(globalThis);
