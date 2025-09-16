document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contacto-form");
  const mensajeEstado = document.getElementById("mensaje-estado");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Evita recargar la página

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (nombre && correo && mensaje) {
      mensajeEstado.textContent = "¡Gracias por contactarnos, " + nombre + "!";
      mensajeEstado.style.color = "green";
      form.reset();
    } else {
      mensajeEstado.textContent = "Por favor completa todos los campos.";
      mensajeEstado.style.color = "red";
    }
  });
});
