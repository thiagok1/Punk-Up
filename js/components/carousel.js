import { loadProducts } from "../produtos.js";

export async function  displayCarousel() {
  var produtos = await loadProducts();
  var itensCorousel = "";
  produtos.forEach((produto,index) => 
    itensCorousel +=
    `<div class="carousel-item ${index === 0 ? 'active' : ''}">
      <div class = "card-produto">
        <img class="d-block" src="${produto.image}" alt="Primeiro Slide" style="  width:15vw;">
        <div class="produto-info">
          <h2>${produto.name}</h2>
          <p>${produto.description}</p>
          <div class="d-flex justify-content-around align-items-center">
            <h3 class="preco">R$ ${produto.price.toFixed(2)}</h3>
            <a class="b-saiba" href= "./produto.html?produtoId=${(produto.id)}">Comprar</a>
          </div>
        </div>
      </div>
    </div>
  `);
  itensCorousel +=(`<a class="carousel-control-prev" href="#carouselExampleControls" role="button" data-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="sr-only">Anterior</span>
                    </a>
                    <a class="carousel-control-next" href="#carouselExampleControls" role="button" data-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="false"></span>
                        <span class="sr-only">Próximo</span>
                    </a>`);
  console.log(itensCorousel);
  return itensCorousel;
} 