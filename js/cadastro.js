import { header } from "./components/header.js";
import {footer} from "./components/footer.js";
document.addEventListener("DOMContentLoaded", async () => {
    
    document.getElementById('header').innerHTML = header();
    document.getElementById('footer').innerHTML = footer();
});

function validarCampoObrigatorio(input, elementoErro, mensagem) {
    if (input.value.trim() === "") {
        elementoErro.textContent = mensagem;
        input.classList.add("input-error");
        return false;
    }
    elementoErro.textContent = "";
    input.classList.remove("input-error");
    return true;
}

function validarEmail(input, elementoErro) {
    let regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (input.value.trim() === "") {
        elementoErro.textContent = "O e-mail é obrigatório.";
        input.classList.add("input-error");
        return false;
    } else if (!regexEmail.test(input.value)) {
        elementoErro.textContent = "E-mail inválido.";
        input.classList.add("input-error");
        return false;
    }
    elementoErro.textContent = "";
    input.classList.remove("input-error");
    return true;
}
function validarSenha(input, elementoErro) {
    let regexSenha = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*\W).{8,}$/;
    if (input.value.trim() === "") {
        elementoErro.textContent = "A senha é obrigatória.";
        input.classList.add("input-error");
        return false;
    } else if (!regexSenha.test(input.value)) {
        elementoErro.textContent = "A senha deve ter no mínimo 8 caracteres, contendo pelo menos uma letra, um número e um caracter especial.";
        input.classList.add("input-error");
        return false;
    }
    elementoErro.textContent = "";
    input.classList.remove("input-error");
    return true;
}
function validarConfirmacaoSenha(input, inputSenha, elementoErro) {
    if (input.value.trim() === "") {
        elementoErro.textContent = "A confirmação da senha é obrigatória.";
        input.classList.add("input-error");
        return false;
    } else if (input.value !== inputSenha.value) {
        elementoErro.textContent = "As senhas não conferem.";
        input.classList.add("input-error");
        return false;
    }
    elementoErro.textContent = "";
    input.classList.remove("input-error");
    return true;
}


//valida username
document.getElementById("username").addEventListener("blur", function() {
    validarCampoObrigatorio(this, document.getElementById("erroUser"), "O nome é obrigatório.");
});
//valida email
document.getElementById("email").addEventListener("blur", function() {
    validarEmail(this, document.getElementById("erroEmail"));
});
//valida senha
document.getElementById("password").addEventListener("blur", function() {
    validarSenha(this, document.getElementById("erroPassword"));
});
//valida confirmação de senha
document.getElementById("passwordConf").addEventListener("blur", function() {
    validarConfirmacaoSenha(this, document.getElementById("password"), document.getElementById("erroPasswordConf"));
});

document.getElementById("cadastroForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let username = document.getElementById("username");
    let email = document.getElementById("email");
    let password = document.getElementById("password");
    let passwordConf = document.getElementById("passwordConf");
    let erroUser = document.getElementById("erroUser");
    let erroEmail = document.getElementById("erroEmail");
    let erroSenha = document.getElementById("erroPassword");
    let erroSenhaConf = document.getElementById("erroPasswordConf");

    let usernameValido = validarCampoObrigatorio(username, erroUser, "O username é obrigatório.");
    let emailValido = validarEmail(email, erroEmail);
    let senhaValida = validarSenha(password, erroSenha);
    let senhaConfValida = validarConfirmacaoSenha(passwordConf, password, erroSenhaConf);

    let carrinho = localStorage.getItem('carrinho');
    carrinho = JSON.parse(carrinho);
    if(carrinho === null||carrinho === undefined){
        carrinho = [];
    }

    if (usernameValido && emailValido && senhaValida && senhaConfValida) {
        let user = {
            username: username.value,
            email: email.value,
            password: password.value,
            carrinho:carrinho
        }
        let users = localStorage.getItem('Users');
        if(users === null){
            users = [];
        }else{
            users = JSON.parse(users);
        }
        users.push(user);
        localStorage.setItem('Users', JSON.stringify(users));
        window.location.href = "./index.html";
    }
});