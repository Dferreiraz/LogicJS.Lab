const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
    js.configs.recommended,
    {
        files: ["**/*.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "script",
            globals: {
                ...globals.browser,
                LogJS: "readonly",
                CalcLogic: "readonly",
                StorageLogic: "readonly",
                TaskLogic: "readonly",
            },
        },
        rules: {
            "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
        },
    },
    {
        // Núcleos puros são carregados como script no navegador e via require nos testes.
        files: ["**/logic.js"],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
    },
    {
        files: ["tests/**/*.js", "eslint.config.js"],
        languageOptions: {
            sourceType: "commonjs",
            globals: {
                ...globals.node,
            },
        },
    },
    {
        ignores: ["node_modules/"],
    },
];
