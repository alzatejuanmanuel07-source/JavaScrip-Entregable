document.getElementByld("contar").addEventListener("click",
     () => {
        const texto = document.getElementById("palabra").value;
        let contador = 0;
        for (let i = 0; i < texto.length; i++) {
            const letra = texto[i].toLowerCase();
            if (letra === "a" || letra === "e" || letra === "i" || letra === "o" || letra === "u") {
                contador++;
            }
        }
        document.getElementById("resultado").textContent = "Vocales encontradas: "+ contador;
     });