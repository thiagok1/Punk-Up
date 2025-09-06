export function botaoCarrinho(){
    return `
    <a href="carrinho.html">
            <span class="badge badge-light" id="produtos-carrinho">${contaProdutos()}</span>
            <i class="fa-solid fa-cart-shopping"></i>
        </a>
    `;
}
function contaProdutos(){
    let nprodutos = 0
    let user = localStorage.getItem("User");
    user = JSON.parse(user);
    let carrinho = [];
    if(user == null || user == undefined){
        carrinho = JSON.parse(localStorage.getItem('carrinho'));
    }
    else{
        carrinho = user.carrinho;
    }
    if(carrinho !== null && carrinho !== undefined){
        carrinho.forEach(element => {
            nprodutos += Number.parseInt(element.quantidade) ;
         });
    }

    return nprodutos;
}
