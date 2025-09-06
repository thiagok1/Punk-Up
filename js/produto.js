import { header } from "./components/header.js";
import {footer} from "./components/footer.js";
import {botaoCarrinho} from "./components/botaoCarrinho.js";

document.addEventListener("DOMContentLoaded", async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const produtoId = urlParams.get('produtoId');

    let produtos = await loadProdutosLista();
    let produto = produtos.find(produto => produto.id == produtoId);
    produto.quantidade = 1;

    document.getElementById('header').innerHTML = header();
    document.getElementById('footer').innerHTML = footer();
    document.getElementById('produto').innerHTML = loadProduto(produto);
    document.getElementById('flooter-buttom').innerHTML = botaoCarrinho();

    let user = JSON.parse(localStorage.getItem('User'));
    if(user !== null){
        document.getElementById('btn-login').textContent = "Logout";
        document.getElementById('header-username').textContent = `Olá, ${user.username}`;
        document.getElementById('btn-login').addEventListener('click', () => {
            localStorage.removeItem('User');
            window.location.href = "./login.html";
        });
    }

    window.atualizaSubtotal = atualizaSubtotal;
    window.addCarrinho = addCarrinho;
});
export async function loadProdutosLista() {
    const response = await fetch('./data/products.json');
    const produtos = await response.json();
    return produtos;
  }
function loadProduto(produto){
    let sizeOptions = produto.sizes.map(size => `<option value="${size.toLowerCase()}">${size}</option>`).join('');;
    let colorOptions = produto.colors.map(color => `<option value="${color.toLowerCase()}">${color}</option>`).join('');

    return `
    <div class="prod">
        <img src="${produto.image}" alt="" style="height: 60vh;">
        <div class="prod-info">
            <h3>${produto.name}</h3>
            <div id="opcao-quantidade">
             <label for="quantidade">Quantidade:</label>
            <input type="number" name="quantidade" id="quantidade" placeholder="quantidade" value="1" style = "width: 50px;" onchange="atualizaSubtotal(${produto.id},${produto.price},this.value)">
            </div>
           <div id="opcao-tamanho">
                <label for="tamanho">Tamanho:</label>
                <select name="tamanho" id="tamanho">
                    ${sizeOptions}
                </select>
            </div>
            <div id="opcao-cor">
                <label for="cor">Cor:</label>
                <select name="cor" id="cor" >
                    ${colorOptions}
                </select>
            </div>
            <h2 id="preco">R$ ${produto.price.toFixed(2)}</h2>
             <p id="subtotal${produto.id}" >Subtotal: R$ ${(produto.price * produto.quantidade).toFixed(2)}</p>
            <button class="b-saiba" onclick="addCarrinho(${(produto.id)},${(produto.price)})">Comprar</button>
        </div>
    </div>
    `;
}

export function atualizaSubtotal(id, price, quantidade) {
    if (quantidade < 1) {
        quantidade = 1;
        alert("Quantidade mínima é 1");
        document.getElementById('quantidade').value = 1;
    }
    else{
        let subtotal = document.getElementById(`subtotal${id}`);
        subtotal.innerHTML = `Subtotal: R$ ${(price * quantidade).toFixed(2)}`;
    }
    
}
export function addCarrinho(id,preco){
    let User = localStorage.getItem('User');
    let produtoCompra = {
        id: id,
        quantidade: document.getElementById('quantidade').value,
        tamanho: document.getElementById('tamanho').value,
        cor: document.getElementById('cor').value,
        preco: preco
    }
    if (User == null) {
        let carrinho = localStorage.getItem('carrinho');
        carrinho = JSON.parse(carrinho); 
        if (carrinho == null || carrinho == undefined){
            carrinho = []
        }
        carrinho.push(produtoCompra);
        localStorage.setItem('carrinho', JSON.stringify(carrinho));

    }

    else {
    User = JSON.parse(User);
    if(User.carrinho === null|| User.carrinho === undefined){
        User.carrinho = [];
    }
    User.carrinho.push(produtoCompra);
    localStorage.setItem('User', JSON.stringify(User));
    }
    document.getElementById('flooter-buttom').innerHTML = botaoCarrinho();
    alert("Produto Adicionado ao Carrinho");
}
