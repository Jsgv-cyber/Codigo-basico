window.addEventListener("load", inicio, true);

function inicio() {
    document.getElementById("mensaje").addEventListener("keyup", function () {
        this.value = this.value.toUpperCase();
    }, true);

    document.getElementById("cifrar").addEventListener("click", function () {
        let texto = document.getElementById("mensaje").value;
        let desplazamiento = parseInt(document.getElementById("desplazamiento").value, 10) || 0;
        document.getElementById("mensaje2").value = cifrar(texto, desplazamiento);
    }, true);

    document.getElementById("descifrar").addEventListener("click", function () {
        let texto = document.getElementById("mensaje").value;
        let desplazamiento = parseInt(document.getElementById("desplazamiento").value, 10) || 0;
        document.getElementById("mensaje2").value = descifrar(texto, desplazamiento);
    }, true);
}

function cifrar(texto, desplazamiento) {
    if (!texto) return "";
    const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    desplazamiento = (desplazamiento % 26 + 26) % 26;

    return texto.toUpperCase().replace(/[A-Z]/g, c =>
        letras[(letras.indexOf(c) + desplazamiento) % 26]
    );
}

function descifrar(texto, desplazamiento) {
    return cifrar(texto, -desplazamiento);
}