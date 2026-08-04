'use strict';

var CLASES_TABLERO = ['tablero--facil', 'tablero--medio', 'tablero--dificil'];

function mezclarLista(lista) {
    var copia = lista.slice(0);
    var i = 0;
    var azar = 0;
    var auxiliar = null;
    for (i = copia.length - 1; i > 0; i = i - 1) {
        azar = Math.floor(Math.random() * (i + 1));
        auxiliar = copia[i];
        copia[i] = copia[azar];
        copia[azar] = auxiliar;
    }
    return copia;
}

function armarMazo(cantidadPares) {
    var elegidos = mezclarLista(ESCUDOS).slice(0, cantidadPares);
    var mazo = [];
    var i = 0;
    for (i = 0; i < elegidos.length; i = i + 1) {
        mazo.push(elegidos[i]);
        mazo.push(elegidos[i]);
    }
    return mezclarLista(mazo);
}

function crearCarta(escudo, indice) {
    var boton = document.createElement('button');
    var interior = document.createElement('span');
    var dorso = document.createElement('span');
    var marca = document.createElement('span');
    var frente = document.createElement('span');
    var imagen = document.createElement('img');
    boton.className = 'carta';
    boton.type = 'button';
    boton.setAttribute('data-escudo', escudo.id);
    boton.setAttribute('data-indice', indice);
    boton.setAttribute('aria-label', 'Carta ' + (indice + 1) + ' sin descubrir');
    interior.className = 'carta__interior';
    dorso.className = 'carta__cara carta__cara--dorso';
    marca.className = 'carta__marca';
    frente.className = 'carta__cara carta__cara--frente';
    imagen.className = 'carta__imagen';
    imagen.src = escudo.imagen;
    imagen.alt = 'Escudo de ' + escudo.nombre;
    dorso.appendChild(marca);
    frente.appendChild(imagen);
    interior.appendChild(dorso);
    interior.appendChild(frente);
    boton.appendChild(interior);
    return boton;
}

function limpiarTablero() {
    var i = 0;
    tableroElemento.innerHTML = '';
    for (i = 0; i < CLASES_TABLERO.length; i = i + 1) {
        tableroElemento.classList.remove(CLASES_TABLERO[i]);
    }
    tableroElemento.classList.remove('tablero--bloqueado');
}

function generarTablero() {
    var nivel = obtenerNivel(partida.nivel);
    var mazo = [];
    var i = 0;
    if (hayEscudosSuficientes(ESCUDOS.length, nivel.pares) === false) {
        mostrarAviso('No hay escudos suficientes para armar el nivel elegido.');
        return false;
    }
    mazo = armarMazo(nivel.pares);
    if (esCantidadPar(mazo.length) === false) {
        mostrarAviso('El tablero quedo con una cantidad impar de cartas.');
        return false;
    }
    limpiarTablero();
    tableroElemento.classList.add(nivel.clase);
    for (i = 0; i < mazo.length; i = i + 1) {
        tableroElemento.appendChild(crearCarta(mazo[i], i));
    }
    return true;
}
