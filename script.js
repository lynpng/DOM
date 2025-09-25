const botao = document.getElementById("botao");
const frase = document.getElementById("frase");

botao.addEventListener("click", () => {
   botao.classList.add("luz");
   frase.innerText = "Mudo!";
});

const botao1 = document.getElementById("botao1");
const frase1 = document.getElementById("frase1");

botao1.addEventListener("click", () => {
   botao1.classList.add("luz1");
   frase1.innerText = "Mudo!";
});

const botao2 = document.getElementById("botao2");
const frase2 = document.getElementById("frase2");

botao2.addEventListener("click", () => {
   botao2.classList.add("luz2");
   frase2.innerText = "Mudo!";
});

const botao3 = document.getElementById("botao3");
const frase3 = document.getElementById("frase3");

botao3.addEventListener("click", () => {
   botao3.classList.add("luz3");
   frase3.innerText = "Mudo!";
});