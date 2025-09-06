export const header = () => {
  return `
  <nav class="d-flex">
        <a href="././index.html"  class="logo"><h1>Punk'Up</h1></a>

        <div class="submit-line">
            <input type="text" name="filtro" id="filtro" placeholder="Pesquise Aqui">
            <button class="submit-lente" type="submit">
                <i class="fa fa-search"></i>
            </button>
        </div>

        <ul class="d-flex">
            <li><a href="././produtos.html">Produtos</a></li>
            <li><a href="././index.html#loja">Loja</a></li>
            <li><a href="././index.html#parceiros">Parceiros</a></li>
        </ul>
        <h2 id="header-username"></h2>
        <a  href="././login.html" class="b-login" id="btn-login">Login</a>
        
    </nav>
  `;
}