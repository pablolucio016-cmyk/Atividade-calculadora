let numero1 = document.getElementById('numero1');
let numero2 = document.getElementById('numero2');
let botao = document.getElementById('calcular');
let res = document.getElementById('resultado');

// Adicionando o evento de click ao botão
botao.addEventListener('click', function() {
    // Converte os valores de input para números
    let n1 = parseFloat(numero1.value);
    let n2 = parseFloat(numero2.value);

    // Verifica se os valores são válidos números
    if (isNaN(n1) || isNaN(n2)) {
        res.innerHTML = "Por favor, insira dois números válidos!";
    } else {
        // Chama a função somarNumeros (do arquivo funcao.js)
        try {
            let resultado = somarNumeros(n1, n2); // Função já definida no funcao.js
            res.innerHTML = `Resultado: ${resultado}`;
        } catch (error) {
            res.innerHTML = `Erro: ${error.message}`;
        }
    }
});
