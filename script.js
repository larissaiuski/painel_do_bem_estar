const form = document.getElementById("humor-form");
const humorInput = document.getElementById("humor");
const humorRegistrado = document.getElementById("humor-registrado");
const mensagemBtn = document.getElementById("mensagem-btn");
const mensagemMotivacional = document.getElementById("mensagem-motivacional");

const imagemMotivacional = document.createElement("img");
imagemMotivacional.style.width = "200px";
imagemMotivacional.style.marginTop = "15px";
document.body.appendChild(imagemMotivacional);

const conteudoPorHumor = {
    feliz: {
        frases: [
            "Continue espalhando essa energia positiva!",
            "Aproveite cada momento de alegria!",
            "Sua felicidade pode inspirar outras pessoas."
        ],
        imagens: [""]
    },
    triste: {
        frases: [
            "Tudo bem não estar bem o tempo todo.",
            "Você não está sozinho, tudo vai melhorar.",
            "Seja gentil consigo mesmo hoje."
        ],
        imagens: [""]
    },
    ansioso: {
        frases: [
            "Respire fundo, um passo de cada vez.",
            "Acalme sua mente, você está fazendo o seu melhor.",
            "Foque no agora, o futuro se constrói aos poucos."
        ],
        imagens: [""]
    },
    motivado: {
        frases: [
            "Aproveite essa motivação para realizar algo importante!",
            "Você tem tudo o que precisa para vencer.",
            "Continue firme, seus esforços terão resultado."
        ],
        imagens: [""]
    },
    neutro: {
        frases: [
            "Cada dia é uma nova oportunidade.",
            "O equilíbrio também é essencial.",
            "Cuide de si mesmo, mesmo nos dias comuns."
        ],
        imagens: [""]
    }
};

let humorAtual = "neutro";

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const humor = humorInput.value.trim().toLowerCase();
    humorRegistrado.textContent = "Hoje você se sente: " + humor;

    if (conteudoPorHumor[humor]) {
        humorAtual = humor;
    } else {
        humorAtual = "neutro";
    }

    localStorage.setItem("humor", humorAtual);
    humorInput.value = "";
});

window.addEventListener("load", function() {
    const humorSalvo = localStorage.getItem("humor");
    if (humorSalvo && conteudoPorHumor[humorSalvo]) {
        humorAtual = humorSalvo;
        humorRegistrado.textContent = "Hoje você se sente: " + humorSalvo;
    }
});

mensagemBtn.addEventListener("click", function() {
    const conteudo = conteudoPorHumor[humorAtual];
    const frases = conteudo.frases;
    const indiceFrase = Math.floor(Math.random() * frases.length);
    mensagemMotivacional.textContent = frases[indiceFrase];
});

  


