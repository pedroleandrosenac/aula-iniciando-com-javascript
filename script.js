const btnAlterar = document.querySelector("#btn-alterar");
const btnDesfazer = document.querySelector("#btn-desfazer");

const corpoDaPagina = document.body;

btnAlterar.addEventListener("click", function () {
  corpoDaPagina.style.backgroundColor = "black";
  corpoDaPagina.style.color = "white";
});

btnDesfazer.addEventListener("click", function () {
  corpoDaPagina.style.backgroundColor = "white";
  corpoDaPagina.style.color = "black";
});

const btnTraduzir = document.querySelector("#btn-traduzir")
const btnOriginal = document.querySelector("#btn-original")
const titulo = document.querySelector("h1")
const paragrafo = document.querySelector("p")

btnTraduzir.addEventListener("click", function(){
    titulo.textContent = "O que é Lorem Ipsum?"
    paragrafo.textContent = "Lorem Ipsum é simplesmente um texto fictício da indústria de impressão e composição gráfica."
})

btnOriginal.addEventListener("click", function(){
    titulo.textContent = "What is Lorem Ipsum?"
    paragrafo.textContent = "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
})

const btnAdicionar = document.querySelector("#btn-adicionar")
const btnRemover = document.querySelector("#btn-remover")

btnAdicionar.addEventListener("click", function(){

    const imagem = document.createElement("img")

    imagem.src = 'ryan-espanhol.webp'
    imagem.alt = "Ryan Espanhol"
    imagem.style.width = "300px"

    const section = document.querySelector("section")

    section.append(imagem)

})

btnRemover.addEventListener("click", function(){
    const imagem = document.querySelector("img")

    imagem.remove()
})