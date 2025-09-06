import { header } from "./components/header.js";
import {footer} from "./components/footer.js";
import {botaoCarrinho} from "./components/botaoCarrinho.js";

document.addEventListener("DOMContentLoaded", async () => {
    
    document.getElementById('header').innerHTML = header();
    document.getElementById('footer').innerHTML = footer();
    let user = JSON.parse(localStorage.getItem('User'));
    if(user !== null && user !== undefined ){
        document.getElementById('btn-login').textContent = "Logout";
        document.getElementById('header-username').textContent = `Olá, ${user.username}`;
        document.getElementById('btn-login').addEventListener('click', () => {
            localStorage.removeItem('User');
            window.location.href = "./login.html";
        });
    }
    document.getElementById('maisVendidos').innerHTML = await displayProdutosMaisVendidos("roupa");
    document.getElementById('roupas').innerHTML = await displayProdutos("roupa");
    document.getElementById('acessorios').innerHTML = await displayProdutos("acessorio");
    document.getElementById('calcados').innerHTML = await displayProdutos("calcado");
    document.getElementById('flooter-buttom').innerHTML = botaoCarrinho();


});

export async function loadProducts() {
    const response = await fetch('./data/products.json');
    const products = await response.json();
    return products;
  }

export async function displayProdutos(categoria) {
    var produtos = await loadProducts();
    var itens= "";
    produtos.forEach(produto => {
        if(produto.category === categoria){
            itens += `
            <a href = "./produto.html?produtoId=${(produto.id)}">
                <div class="d-flex flex-column justify-content-between style="width: 10vw; height: 20vw;">
                    <img src="${produto.image}" alt="" style="width: 14vw;">
                    <div>
                        <h2 style="font-size: 14px">${produto.name}</h2>
                        <b>R$ ${produto.price.toFixed(2)}</b>
                    </div>
                </div>
            </a>
            `
        }
    });
    return itens;
}

export async function displayProdutosMaisVendidos() {
    var produtos =  await fetch('./data/products.json');
    produtos = await produtos.json();
    var itens= "";
    produtos.forEach((produto) => {  
            itens += `
            <a href = "./produto.html?produtoId=${(produto.id)}">
                <div class="d-flex flex-column justify-content-between style="width: 10vw; height: 20vw;">
                    <img src="${produto.image}" alt="" style="width: 14vw;">
                    <div>
                        <h2 style="font-size: 14px">${produto.name}</h2>
                        <b>R$ ${produto.price.toFixed(2)}</b>
                    </div>
                </div>
            </a>
            `
    });
    return itens;
}