let contador = 0;
setInterval(() => {
    contador++;
    document.getElementById("numero").textContent = contador;
}, 1000);