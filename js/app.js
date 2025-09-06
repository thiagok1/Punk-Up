import { header } from "./components/header.js";
import {footer} from "./components/footer.js";
import {displayCarousel} from "./components/carousel.js";
import {botaoCarrinho} from "./components/botaoCarrinho.js";

document.addEventListener("DOMContentLoaded", async () => {
    
    document.getElementById('header').innerHTML = header();
    document.getElementById('footer').innerHTML = footer();
    const currentPage = document.body.getAttribute('data-page');
    let user = JSON.parse(localStorage.getItem('User'));
    if(user !== null){
        document.getElementById('btn-login').textContent = "Logout";
        document.getElementById('header-username').textContent = `Olá, ${user.username}`;
        document.getElementById('btn-login').addEventListener('click', () => {
            localStorage.removeItem('User');
            window.location.href = "./login.html";
        });
    }

    if(currentPage === "index"){
         document.getElementById('carousel-inner').innerHTML = await displayCarousel();
         document.getElementById('flooter-buttom').innerHTML = botaoCarrinho();
    }
    else if(currentPage === "produtos"){
        document.getElementById('maisVendidos').innerHTML = await displayProdutosMaisVendidos("roupa");
        document.getElementById('roupas').innerHTML = await displayProdutos("roupa");
        document.getElementById('acessorios').innerHTML = await displayProdutos("acessorio");
        document.getElementById('calcados').innerHTML = await displayProdutos("calcado");
        document.getElementById('flooter-buttom').innerHTML = botaoCarrinho();
    }
    else if(currentPage === "login"){
        document.getElementById('loginForm').addEventListener('submit', async (event) => {
            event.preventDefault();
        })  
    }
});
export async function removeItem(id){
    var carrinho = JSON.parse(localStorage.getItem('carrinho'));
    carrinho = carrinho.filter(item => item !== id);
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    document.getElementById('lista-produtos').innerHTML = await displayCartProducts();
}