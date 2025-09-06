


export   async function carregaListaProdutos() {
    const response = await fetch('./data/products.json');
    let produtos = await response.json();
    let user = localStorage.getItem('User');
    user = JSON.parse(user);
    let carrinho
    if (user == null || user == undefined){
         carrinho = localStorage.getItem('carrinho');
        carrinho = JSON.parse(carrinho);
    }
    else{
        carrinho = user.carrinho;
    }
    carrinho.forEach(item=>{
        let produto = produtos.find(produto => produto.id === item.id);
        item.imagem = produto.image;
        item.nome = produto.name;
    });
    return carrinho;

}
export async function displayCartProducts() {
    const carrinho =  await carregaListaProdutos();
    let produtos = "";
    carrinho.forEach((item,index) => {

        produtos += `
        <div class="card-prod">
            <img src="${item.imagem}" alt="" style="width:10vw">
            <div>
                <h3>${item.nome}</h3>
                <p>Preço: R$ ${(item.preco.toFixed(2))}</p>
                <span>Quantidade: ${(item.quantidade)}</span>
                <div id="opcao-tamanho">
                    <span>
                        Tamanho: ${item.tamanho}
                    </span>
                </div>
                <div id="opcao-cor">
                    <span>
                       Cor: ${item.cor}
                    </span>
                </div>
                <b id="subtotal${item.id}" >Subtotal: R$ ${((item.preco * item.quantidade).toFixed(2))}</b>
            </div>
            <button class="btn-remove" onclick="removeItem(${index})">
                <i class="fa-solid fa-x"></i>
            </button>
        </div>
        `;
    });
    return produtos;
}

export function atualizaSubtotal(id, price, quantidade) {
    if (quantidade < 1) {
        quantidade = 1;
        alert("Quantidade mínima é 1");
    }
    else{
        let subtotal = document.getElementById(`subtotal${id}`);
        subtotal.innerHTML = `Subtotal: R$ ${(price * quantidade).toFixed(2)}`;
    }
    
}
