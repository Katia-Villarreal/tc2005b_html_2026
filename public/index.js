const btnLogin = document.getElementById("btnLogin"); 
const username = document.getElementById("username");
const password = document.getElementById("password");

btnLogin.addEventListener("click", evento)

function evento(){
    console.log(username)
    alert("Omg, " + username.value + " you clicked the button!!!" );
}

function validarCampos() {
    if (username.value === "" || password.value === "") {
        alert("You must complete all fields");
        return false;
    }
    return true;
}

function validarCredenciales() {
    if (username.value === "admin" && password.value === "1234") {
        return true;
    } else {
        alert("Incorrect username or password");
        return false;
    }
}

btnLogin.addEventListener("click", function() {
    if (validarCampos() && validarCredenciales()) {
        document.body.style.backgroundColor = "#ca98ff";
        window.location.href = "home.html";
    }
});