const resultadoInput = document.getElementById('resultado');
let expressao = '';

function adicionarAoResultado(valor) {
    expressao += valor;
    resultadoInput.value = expressao;
}

function limpar() {
    expressao = '';
    resultadoInput.value = '';
}

function apagarUltimo() {
    expressao = expressao.slice(0, -1);
    resultadoInput.value = expressao;
}

function calcular() {
    try {
        // Usa a função eval() para avaliar a expressão matemática
        // ATENÇÃO: eval() pode ser perigoso se a entrada não for controlada.
        // Para uma calculadora mais robusta em produção, seria melhor
        // analisar a expressão de forma segura.
        const resultado = eval(expressao);
        resultadoInput.value = resultado;
        expressao = resultado.toString(); // Permite continuar calculando a partir do resultado
    } catch (error) {
        resultadoInput.value = 'Erro';
        expressao = '';
    }
}