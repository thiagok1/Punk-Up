import { header } from "./components/header.js";
import {footer} from "./components/footer.js";
document.addEventListener("DOMContentLoaded", async () => {
    
    document.getElementById('header').innerHTML = header();
    document.getElementById('footer').innerHTML = footer();
});
document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();
    let users = JSON.parse(localStorage.getItem("Users"));
    users.forEach(user => {
        if(user.username === document.getElementById("username").value && user.password === document.getElementById("password").value){
            localStorage.setItem("User", JSON.stringify(user));
            window.location.href = "index.html";
        }
    });
    document.getElementById("erroLogin").textContent = "Usuário ou senha inválidos.";
});