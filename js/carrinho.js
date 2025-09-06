import { header } from "./components/header.js";
import {footer} from "./components/footer.js";
import {displayCartProducts} from "./components/produtosCarrinho.js";

document.addEventListener("DOMContentLoaded", async () => {
    
    document.getElementById('header').innerHTML = header();
    document.getElementById('footer').innerHTML = footer();
    let user = JSON.parse(localStorage.getItem('User'));
    if(user !== null){
        document.getElementById('btn-login').textContent = "Logout";
        document.getElementById('header-username').textContent = `Olá, ${user.username}`;
        document.getElementById('btn-login').addEventListener('click', () => {
            localStorage.removeItem('User');
            window.location.href = "./login.html";
        });
    }
    document.getElementById('lista-produtos').innerHTML = await displayCartProducts();
    document.getElementById('quantidade-produtos').textContent = `Seu Carrinho contem ${(contaProdutos())} produtos`;
    document.getElementById('total').textContent = `Total: R$: ${(calculaTotal().toFixed(2))}`;

    document.getElementById('form-pagamento').addEventListener('submit', async (event) => {
        event.preventDefault();
        window.location.href = "./login.html";
    }) 
    window.removeItem = removeItem;
});


export async function removeItem(index){
    let user = localStorage.getItem("User");
    user = JSON.parse(user);
    if(user == null || user == undefined){
         var carrinho = JSON.parse(localStorage.getItem('carrinho'));
        carrinho.splice(index,1);
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
        document.getElementById('lista-produtos').innerHTML = await displayCartProducts();
    }
    else{
        user.carrinho.splice(index,1);
        localStorage.setItem('User', JSON.stringify(user));
        document.getElementById('lista-produtos').innerHTML = await displayCartProducts();
    }
    document.getElementById('quantidade-produtos').textContent = `Seu Carrinho contem ${(contaProdutos())} produtos`;
    document.getElementById('total').textContent = `Total: R$: ${(calculaTotal().toFixed(2))}`;
}
function contaProdutos(){
    let nprodutos = 0
    let user = localStorage.getItem("User");
    user = JSON.parse(user);
    let carrinho;
    if(user == null || user == undefined){
        carrinho = JSON.parse(localStorage.getItem('carrinho'));
    }
    else{
        carrinho = user.carrinho;
    }
    carrinho.forEach(element => {
        nprodutos += Number.parseInt(element.quantidade) ;
    });

    return nprodutos;
}
function calculaTotal(){
    let total = 0
    let user = localStorage.getItem("User");
    user = JSON.parse(user);
    let carrinho;
    if(user == null || user == undefined){
        carrinho = JSON.parse(localStorage.getItem('carrinho'));
    }
    else{
        carrinho = user.carrinho;
    }
    carrinho.forEach(element => {
        console.log( ((Number.parseFloat(element.quantidade)) * (Number.parseFloat(element.preco))))
        total += ((Number.parseFloat(element.quantidade)) * (Number.parseFloat(element.preco))) ;
    });
    return total;
}