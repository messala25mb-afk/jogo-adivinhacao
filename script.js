// Sorteia um número entre 1 e 100
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Quantidade máxima de tentativas
let maxTentativas = 10;
let tentativas = maxTentativas;

// Captura os elementos do HTML
const campoPalpite = document.getElementById("palpite");
const botao = document.getElementById("btnChutar");
const mensagem = document.getElementById("mensagem");
const textoTentativas = document.getElementById("tentativas");
const reiniciar = document.getElementById("reiniciar");

// Atualiza o texto inicial das tentativas
textoTentativas.textContent = "Tentativas restantes: " + tentativas;

// Evento de clique no botão Chutar
botao.addEventListener("click", function () {

    let palpite = parseInt(campoPalpite.value);

    // Validação
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagem.textContent = "Digite um número entre 1 e 100.";
        campoPalpite.value = "";
        campoPalpite.focus();
        return;
    }

    // Diminui uma tentativa
    tentativas--;

    // Atualiza o texto das tentativas
    textoTentativas.textContent = "Tentativas restantes: " + tentativas;

    // Verifica se acertou
    if (palpite === numeroSecreto) {

        let usadas = maxTentativas - tentativas;

        mensagem.textContent =
            "🎉 Você acertou em " + usadas + " tentativa(s)!";

        botao.disabled = true;
        campoPalpite.disabled = true;

        return;
    }

    // Número menor
    else if (palpite < numeroSecreto) {

        mensagem.textContent = "O número secreto é maior.";

    }

    // Número maior
    else {

        mensagem.textContent = "O número secreto é menor.";

    }

    // Acabaram as tentativas
    if (tentativas === 0) {

        mensagem.textContent =
            "❌ Você perdeu! O número era " + numeroSecreto;

        botao.disabled = true;
        campoPalpite.disabled = true;

    }

    // Limpa o campo
    campoPalpite.value = "";

    // Coloca o cursor novamente
    campoPalpite.focus();

});

// Permite jogar apertando ENTER
campoPalpite.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {

        botao.click();

    }

});

// Reinicia o jogo
reiniciar.addEventListener("click", function () {

    numeroSecreto = Math.floor(Math.random() * 100) + 1;

    tentativas = maxTentativas;

    textoTentativas.textContent =
        "Tentativas restantes: " + tentativas;

    mensagem.textContent = "";

    campoPalpite.value = "";

    botao.disabled = false;
    campoPalpite.disabled = false;

    campoPalpite.focus();

});