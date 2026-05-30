const botao = document.getElementById("btnMensagem");
if(!botao) {
// Elemento ausente nesta página
} else {
 // registram um ouvinte  para o evento "click" no botao
 botao.addEventListener("click", function (){
    // alert(): caixa de diálogo natia do navegador com a mensagem
    alert("olá! o pão de queijo quentinho acaba de sair do forno")

    // console.log(): mensagem no DevTools (F12) para de
    console.log("Botão de boas-vindas clicado.");
    
 });
};

const botao2 = document.getElementById("botao2");
if(!botao2) {
// Elemento ausente nesta página
} else {
 // registram um ouvinte  para o evento "click" no botao
 botao2.addEventListener("click", function (){
    // alert(): caixa de diálogo natia do navegador com a mensagem
    alert("croissant de chocolate com 20% de desconto hoje!")

    // console.log(): mensagem no DevTools (F12) para de
    console.log("Botão de boas-vindas clicado.");
    
 });
};



