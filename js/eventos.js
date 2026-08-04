'use strict';

var botonRanking = document.getElementById('boton-ranking');
var botonRankingJuego = document.getElementById('boton-ranking-juego');
var botonAyuda = document.getElementById('boton-ayuda');
var botonCerrarAyuda = document.getElementById('boton-cerrar-ayuda');
var botonReiniciar = document.getElementById('boton-reiniciar');
var botonNuevaPartida = document.getElementById('boton-nueva-partida');
var botonSiguienteNivel = document.getElementById('boton-siguiente-nivel');
var botonJugarOtra = document.getElementById('boton-jugar-otra');
var botonCerrarResultado = document.getElementById('boton-cerrar-resultado');
var botonVerRankingFinal = document.getElementById('boton-ver-ranking-final');
var botonCerrarRanking = document.getElementById('boton-cerrar-ranking');
var botonBorrarRanking = document.getElementById('boton-borrar-ranking');
var botonConfirmarBorrado = document.getElementById('boton-confirmar-borrado');
var botonCancelarBorrado = document.getElementById('boton-cancelar-borrado');
var controlesNivel = document.querySelectorAll('.opcion__control');

function obtenerNivelElegido() {
    var i = 0;
    for (i = 0; i < controlesNivel.length; i = i + 1) {
        if (controlesNivel[i].checked === true) {
            return controlesNivel[i].value;
        }
    }
    return '';
}

function buscarCartaDesde(elemento) {
    var actual = elemento;
    while (actual !== null && actual !== tableroElemento) {
        if (actual.classList !== undefined && actual.classList.contains('carta') === true) {
            return actual;
        }
        actual = actual.parentNode;
    }
    return null;
}

function abrirRanking() {
    renderizarRanking();
    abrirModal(modalRanking);
}

function manejarEnvioInicio(evento) {
    var revisionNombre = validarNombreJugador(campoNombre.value);
    var revisionNivel = validarNivel(obtenerNivelElegido());
    evento.preventDefault();
    limpiarError(errorNombre, campoNombre);
    limpiarError(errorNivel, null);
    if (revisionNombre.valido === false) {
        mostrarError(errorNombre, campoNombre, revisionNombre.mensaje);
        campoNombre.focus();
        return;
    }
    if (revisionNivel.valido === false) {
        mostrarError(errorNivel, null, revisionNivel.mensaje);
        return;
    }
    comenzarPartida(revisionNombre.valor, revisionNivel.valor, campoProgresivo.checked);
}

function manejarEscrituraNombre() {
    limpiarError(errorNombre, campoNombre);
}

function manejarCambioNivel() {
    limpiarError(errorNivel, null);
}

function manejarClickTablero(evento) {
    var carta = buscarCartaDesde(evento.target);
    if (carta === null) {
        return;
    }
    seleccionarCarta(carta);
}

function manejarReinicio() {
    reiniciarPartida();
}

function manejarNuevaPartida() {
    volverAlInicio();
    campoNombre.focus();
}

function manejarSiguienteNivel() {
    pasarAlSiguienteNivel();
}

function manejarJugarOtra() {
    cerrarModal(modalResultado);
    volverAlInicio();
    campoNombre.focus();
}

function manejarCerrarResultado() {
    cerrarModal(modalResultado);
}

function manejarVerRankingFinal() {
    cerrarModal(modalResultado);
    abrirRanking();
}

function manejarAbrirRanking() {
    abrirRanking();
}

function manejarCerrarRanking() {
    cerrarModal(modalRanking);
}

function manejarCambioOrden() {
    renderizarRanking();
}

function manejarPedidoBorrado() {
    abrirModal(modalConfirmar);
}

function manejarConfirmarBorrado() {
    borrarRanking();
    cerrarModal(modalConfirmar);
    renderizarRanking();
}

function manejarCancelarBorrado() {
    cerrarModal(modalConfirmar);
}

function manejarAbrirAyuda() {
    abrirModal(modalAyuda);
}

function manejarCerrarAyuda() {
    cerrarModal(modalAyuda);
}

function manejarTecla(evento) {
    if (evento.key !== 'Escape') {
        return;
    }
    cerrarModal(modalResultado);
    cerrarModal(modalRanking);
    cerrarModal(modalConfirmar);
    cerrarModal(modalAyuda);
}

function iniciarEventos() {
    var i = 0;
    formInicio.addEventListener('submit', manejarEnvioInicio);
    campoNombre.addEventListener('input', manejarEscrituraNombre);
    for (i = 0; i < controlesNivel.length; i = i + 1) {
        controlesNivel[i].addEventListener('change', manejarCambioNivel);
    }
    tableroElemento.addEventListener('click', manejarClickTablero);
    botonReiniciar.addEventListener('click', manejarReinicio);
    botonNuevaPartida.addEventListener('click', manejarNuevaPartida);
    botonRanking.addEventListener('click', manejarAbrirRanking);
    botonRankingJuego.addEventListener('click', manejarAbrirRanking);
    botonCerrarRanking.addEventListener('click', manejarCerrarRanking);
    selectorOrden.addEventListener('change', manejarCambioOrden);
    botonBorrarRanking.addEventListener('click', manejarPedidoBorrado);
    botonConfirmarBorrado.addEventListener('click', manejarConfirmarBorrado);
    botonCancelarBorrado.addEventListener('click', manejarCancelarBorrado);
    botonAyuda.addEventListener('click', manejarAbrirAyuda);
    botonCerrarAyuda.addEventListener('click', manejarCerrarAyuda);
    botonSiguienteNivel.addEventListener('click', manejarSiguienteNivel);
    botonJugarOtra.addEventListener('click', manejarJugarOtra);
    botonCerrarResultado.addEventListener('click', manejarCerrarResultado);
    botonVerRankingFinal.addEventListener('click', manejarVerRankingFinal);
    document.addEventListener('keydown', manejarTecla);
}

iniciarEventos();
