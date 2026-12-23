const test = require("node:test");
const assert = require("node:assert/strict");

const { validarExpressao, avaliarExpressao } = require("../projetos/calculadora/logic.js");

test("validarExpressao aceita apenas a allowlist de caracteres", () => {
    assert.equal(validarExpressao("1 + 2 * 3"), true);
    assert.equal(validarExpressao("-5.5 / 2"), true);
    assert.equal(validarExpressao(""), false);
    assert.equal(validarExpressao("   "), false);
    assert.equal(validarExpressao("alert(1)"), false);
    assert.equal(validarExpressao(42), false);
});

test("avaliarExpressao respeita a precedência dos operadores", () => {
    assert.equal(avaliarExpressao("2 + 3 * 4"), 14);
    assert.equal(avaliarExpressao("10 - 6 / 2"), 7);
    assert.equal(avaliarExpressao("2 * 3 + 4 * 5"), 26);
});

test("avaliarExpressao suporta sinal unário e decimais", () => {
    assert.equal(avaliarExpressao("-5 + 2"), -3);
    assert.equal(avaliarExpressao("--5"), 5);
    assert.equal(avaliarExpressao("1.5 + 2.25"), 3.75);
});

test("avaliarExpressao rejeita divisão por zero", () => {
    assert.throws(() => avaliarExpressao("1 / 0"), /Divisão por zero/);
});

test("avaliarExpressao rejeita expressões malformadas", () => {
    assert.throws(() => avaliarExpressao("1 +"), /Expressão inválida/);
    assert.throws(() => avaliarExpressao("1.2.3"), /Número inválido/);
    assert.throws(() => avaliarExpressao("* 2"), /Expressão inválida/);
});
