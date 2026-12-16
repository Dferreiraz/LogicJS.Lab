// Recursos modernos do JavaScript: desestruturação, spread/rest,
// optional chaining, nullish coalescing e template literals.
// As saídas são renderizadas no console virtual via shared/logger.js (LogJS).

const inputNome = document.getElementById('input-nome');
const inputApelido = document.getElementById('input-apelido');
const inputIdade = document.getElementById('input-idade');
const inputCidade = document.getElementById('input-cidade');
const selectTema = document.getElementById('select-tema');
const preview = document.getElementById('preview');

// Configuração padrão imutável para demonstrar merge com spread.
const CONFIG_PADRAO = Object.freeze({
    tema: 'claro',
    notificacoes: true,
    idioma: 'pt-BR',
});

// Lê os campos opcionais sem "esconder" valores válidos como 0 ou ''.
function lerFormulario() {
    const idadeTexto = inputIdade.value.trim();
    const idade = idadeTexto === '' ? null : Number(idadeTexto);
    const cidade = inputCidade.value.trim();

    return {
        nome: inputNome.value.trim() || 'Anônimo',
        apelido: inputApelido.value.trim(),
        idade: Number.isNaN(idade) ? null : idade,
        endereco: cidade ? { cidade } : null,
        preferencias: { tema: selectTema.value || null },
    };
}

function log(linha) {
    LogJS.append('console-output', linha);
}

function atualizarPreview(linhas) {
    preview.textContent = linhas.join('\n');
}

// ?? só cai no fallback para null/undefined; || também cai para '' e 0.
function testarFallback() {
    const perfil = lerFormulario();

    const apelidoSeguro = perfil.apelido ?? 'Sem apelido';
    const apelidoOu = perfil.apelido || 'Sem apelido';
    const idadeSegura = perfil.idade ?? 18;
    const idadeOu = perfil.idade || 18;
    const cidade = perfil.endereco?.cidade ?? 'Não informada';
    const tema = perfil.preferencias?.tema ?? 'claro';

    log('--- ?? (nullish) vs || (OR) ---');
    log(`apelido = "${perfil.apelido}"`);
    log(`apelido ?? 'Sem apelido' -> "${apelidoSeguro}"`);
    log(`apelido || 'Sem apelido' -> "${apelidoOu}"`);
    log(`idade = ${perfil.idade}`);
    log(`idade ?? 18 -> ${idadeSegura} | idade || 18 -> ${idadeOu}`);
    log(`endereco?.cidade ?? 'Não informada' -> "${cidade}"`);
    log(`preferencias?.tema ?? 'claro' -> "${tema}"`);

    atualizarPreview([
        `apelido (??): ${apelidoSeguro}`,
        `apelido (||): ${apelidoOu}`,
        `idade (??): ${idadeSegura}`,
        `idade (||): ${idadeOu}`,
        `cidade: ${cidade}`,
        `tema: ${tema}`,
    ]);
}

function testarDesestruturacao() {
    const perfil = { ...lerFormulario(), uf: 'BA' };

    const { nome, apelido = 'sem apelido', endereco, ...resto } = perfil;
    const { cidade = 'não informada' } = endereco ?? {};
    const [primeiro, segundo, ...outros] = ['HTML', 'CSS', 'JavaScript', 'Tailwind'];

    log('--- Desestruturação ---');
    log("const { nome, apelido = 'sem apelido', ...resto } = perfil;");
    log(`nome = "${nome}" | apelido = "${apelido}"`);
    log(`const { cidade = 'não informada' } = endereco ?? {}; -> "${cidade}"`);
    log(`...resto -> chaves: ${Object.keys(resto).join(', ') || '(nenhuma)'}`);
    log(`[primeiro, segundo, ...outros] -> ${primeiro}, ${segundo} | outros: ${outros.join(', ')}`);
}

// Spread cria novos objetos: o original nunca é mutado.
function testarSpread() {
    const perfil = lerFormulario();

    const configUsuario = {
        tema: perfil.preferencias.tema,
        notificacoes: false,
    };
    const configFinal = { ...CONFIG_PADRAO, ...configUsuario };
    const configClonada = { ...configFinal, idioma: 'en-US' };

    log('--- Spread / merge imutável ---');
    log(`padrão: ${JSON.stringify(CONFIG_PADRAO)}`);
    log(`usuário: ${JSON.stringify(configUsuario)}`);
    log(`merge: ${JSON.stringify(configFinal)}`);
    log(`clone alterado: ${JSON.stringify(configClonada)}`);
    log(`original intacto? ${CONFIG_PADRAO.idioma === 'pt-BR'}`);
}

function testarTemplate() {
    const perfil = lerFormulario();
    const apelido = perfil.apelido ? ` (${perfil.apelido})` : '';

    const mensagem = `Olá, ${perfil.nome}${apelido}!
Idade: ${perfil.idade ?? 'não informada'}
Cidade: ${perfil.endereco?.cidade ?? 'não informada'}
Tema: ${perfil.preferencias.tema ?? 'padrão'}`;

    log('--- Template literals ---');
    for (const linha of mensagem.split('\n')) log(linha);
    preview.textContent = mensagem;
}

function resetar() {
    inputNome.value = 'Davi';
    inputApelido.value = '';
    inputIdade.value = '0';
    inputCidade.value = 'Salvador';
    selectTema.value = '';
    preview.textContent = '// Configure o perfil e execute um teste.';
    LogJS.clear('console-output', '// Estado inicial restaurado.');
}

document.getElementById('btn-fallback').addEventListener('click', testarFallback);
document.getElementById('btn-desestruturar').addEventListener('click', testarDesestruturacao);
document.getElementById('btn-spread').addEventListener('click', testarSpread);
document.getElementById('btn-template').addEventListener('click', testarTemplate);
document.getElementById('btn-reset').addEventListener('click', resetar);
