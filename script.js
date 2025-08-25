document.addEventListener("DOMContentLoaded", () => {
    const memes = [
        "Quando o código funciona na primeira tentativa... 👀",
        "Debugging: a arte de remover bugs que você nem sabia que existiam 🐛",
        "Eu não sou preguiçoso, só otimizo meu tempo 😅",
        "Quem nunca fez copy-paste que atire a primeira tecla!",
        "Programar é como magia: às vezes funciona, às vezes não 🪄",
        "Stack Overflow é meu melhor amigo 🤝",
        "Hoje vou dormir cedo... disse ninguém que é dev ever 😴"
    ];

    const botao = document.getElementById("gerarMeme");
    const memeDiv = document.getElementById("meme");

    botao.addEventListener("click", () => {
        const index = Math.floor(Math.random() * memes.length);
        memeDiv.textContent = memes[index];
        memeDiv.style.backgroundColor = `hsl(${Math.random()*360}, 70%, 90%)`;
    });
});
