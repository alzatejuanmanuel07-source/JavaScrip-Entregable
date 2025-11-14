function actualizarHora() {
    const fecha = new Date();
    const horas = fecha.getHours();
    const minutos = fecha.getMinutes();
    const segundos = fecha.getSeconds();

    document.getElementById("hora").textContent = ${horas}:${minutos}:${segundos};
}
setInterval(actualizarHora, 1000);
actualizarHora();