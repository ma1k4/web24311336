const fotos = document.querySelectorAll('.foto');
let indiceActual = 0;

function cambiarFoto() {
    // Quitamos la clase active de la foto actual
    fotos[indiceActual].classList.remove('active');

    // Calculamos el siguiente índice (vuelve a 0 al llegar al final)
    indiceActual = (indiceActual + 1) % fotos.length;

    // Añadimos la clase active a la nueva foto
    fotos[indiceActual].classList.add('active');
}

// Cambia la foto cada 2000ms (2 segundos)
setInterval(cambiarFoto, 3000);