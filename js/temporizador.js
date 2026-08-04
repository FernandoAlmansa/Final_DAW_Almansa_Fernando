'use strict';

var INTERVALO_RELOJ = 1000;
var idIntervalo = null;

function detenerTemporizador() {
    if (idIntervalo !== null) {
        window.clearInterval(idIntervalo);
        idIntervalo = null;
    }
}

function avanzarSegundo() {
    partida.segundos = partida.segundos + 1;
    descontarPuntoPorSegundo();
    actualizarMarcador();
}

function iniciarTemporizador() {
    if (idIntervalo !== null) {
        return;
    }
    idIntervalo = window.setInterval(avanzarSegundo, INTERVALO_RELOJ);
}

function reiniciarTemporizador() {
    detenerTemporizador();
    partida.segundos = 0;
    actualizarMarcador();
}
