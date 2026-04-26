// coração
const heartElement = document.getElementById("heart");

let heart = "";
for (let y = 1.5; y > -1.5; y -= 0.08) {
    let line = "";
    for (let x = -1.5; x < 1.5; x += 0.04) {
        let formula = Math.pow(x*x + y*y - 1, 3) - x*x*y*y*y;
        line += (formula <= 0) ? "♥" : " ";
    }
    heart += line + "\n";
}
heartElement.innerText = heart;


// música
const botao = document.getElementById("btnMusica");
const musica = document.getElementById("musica");

let tocando = false;

botao.addEventListener("click", () => {
    if (tocando) {
        musica.pause();
        botao.textContent = "▶️ Tocar música";
    } else {
        musica.play();
        botao.textContent = "⏸️ Pausar música";
    }
    tocando = !tocando;
});