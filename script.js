function mostrarAlerta() {
    alert("¡Bienvenido/a! Gracias por visitar este proyecto web interactivo.");
}

document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let mensaje = document.getElementById("mensaje").value.trim();

    let valido = true;

    document.getElementById("errorNombre").textContent = "";
    document.getElementById("errorCorreo").textContent = "";
    document.getElementById("errorMensaje").textContent = "";

    if (nombre === "") {
        document.getElementById("errorNombre").textContent = "Ingrese su nombre";
        valido = false;
    }

    if (correo === "") {
        document.getElementById("errorCorreo").textContent = "Ingrese su correo";
        valido = false;
    }

    if (mensaje === "") {
        document.getElementById("errorMensaje").textContent = "Ingrese un mensaje";
        valido = false;
    }

    if (valido) {
        alert("Formulario enviado correctamente");
        this.reset();
    }
});
