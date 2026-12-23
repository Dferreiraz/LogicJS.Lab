// Núcleo puro da calculadora: validação e avaliação, sem dependência de DOM.
// No navegador fica disponível como window.CalcLogic; no Node, via module.exports (testes).
(function (root) {
    "use strict";

    // Allowlist: apenas dígitos, operadores aritméticos, ponto decimal e espaços.
    // Letras, aspas, parênteses e qualquer caractere de código são rejeitados.
    const EXPRESSAO_PERMITIDA = /^[0-9+\-*/. ]+$/;

    // Validação estrita antes de qualquer cálculo.
    function validarExpressao(expressaoCalculo) {
        if (typeof expressaoCalculo !== "string") return false;
        if (expressaoCalculo.trim() === "") return false;
        return EXPRESSAO_PERMITIDA.test(expressaoCalculo);
    }

    // Avaliador matemático próprio: NÃO usa eval nem Function.
    // Suporta +, -, *, /, números decimais e sinal unário (ex: -5).
    function avaliarExpressao(expressaoCalculo) {
        const s = expressaoCalculo.replace(/\s+/g, "");
        let pos = 0;

        function lerNumero() {
            let sinal = 1;
            while (s[pos] === "+" || s[pos] === "-") {
                if (s[pos] === "-") sinal *= -1;
                pos++;
            }

            const inicio = pos;
            let pontos = 0;
            while (pos < s.length && (/[0-9]/.test(s[pos]) || s[pos] === ".")) {
                if (s[pos] === ".") {
                    pontos++;
                    if (pontos > 1) throw new Error("Número inválido");
                }
                pos++;
            }

            if (inicio === pos) throw new Error("Expressão inválida");
            return sinal * Number(s.slice(inicio, pos));
        }

        function lerTermo() {
            let valor = lerNumero();
            while (s[pos] === "*" || s[pos] === "/") {
                const operador = s[pos];
                pos++;
                const proximo = lerNumero();
                if (operador === "/" && proximo === 0) throw new Error("Divisão por zero");
                valor = operador === "*" ? valor * proximo : valor / proximo;
            }
            return valor;
        }

        function lerSoma() {
            let valor = lerTermo();
            while (s[pos] === "+" || s[pos] === "-") {
                const operador = s[pos];
                pos++;
                const proximo = lerTermo();
                valor = operador === "+" ? valor + proximo : valor - proximo;
            }
            return valor;
        }

        const resultado = lerSoma();
        if (pos !== s.length) throw new Error("Expressão inválida");
        return resultado;
    }

    const api = { validarExpressao, avaliarExpressao };
    root.CalcLogic = api;

    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    }
})(globalThis);
