'use strict';

var CLAVE_SONIDO = 'memotest-sonido';
var VOLUMEN = 0.12;
var contextoAudio = null;
var sonidoActivo = true;
var botonSonido = document.getElementById('boton-sonido');

function leerPreferenciaSonido() {
    var guardado = null;
    try {
        guardado = window.localStorage.getItem(CLAVE_SONIDO);
    } catch (error) {
        guardado = null;
    }
    if (guardado === 'no') {
        return false;
    }
    return true;
}

function guardarPreferenciaSonido(activo) {
    var valor = 'no';
    if (activo === true) {
        valor = 'si';
    }
    try {
        window.localStorage.setItem(CLAVE_SONIDO, valor);
    } catch (error) {
        return false;
    }
    return true;
}

function obtenerContexto() {
    var Constructor = window.AudioContext || window.webkitAudioContext;
    if (Constructor === undefined) {
        return null;
    }
    if (contextoAudio === null) {
        contextoAudio = new Constructor();
    }
    return contextoAudio;
}

function reproducirTono(frecuencia, duracion, forma, retraso) {
    var contexto = obtenerContexto();
    var oscilador = null;
    var ganancia = null;
    var inicio = 0;
    if (sonidoActivo === false || contexto === null) {
        return;
    }
    inicio = contexto.currentTime + retraso;
    oscilador = contexto.createOscillator();
    ganancia = contexto.createGain();
    oscilador.type = forma;
    oscilador.frequency.setValueAtTime(frecuencia, inicio);
    ganancia.gain.setValueAtTime(VOLUMEN, inicio);
    ganancia.gain.exponentialRampToValueAtTime(0.0001, inicio + duracion);
    oscilador.connect(ganancia);
    ganancia.connect(contexto.destination);
    oscilador.start(inicio);
    oscilador.stop(inicio + duracion);
}

function sonarCarta() {
    reproducirTono(520, 0.12, 'triangle', 0);
}

function sonarAcierto() {
    reproducirTono(660, 0.14, 'sine', 0);
    reproducirTono(880, 0.18, 'sine', 0.12);
}

function sonarError() {
    reproducirTono(180, 0.25, 'sawtooth', 0);
}

function sonarVictoria() {
    reproducirTono(523, 0.16, 'sine', 0);
    reproducirTono(659, 0.16, 'sine', 0.16);
    reproducirTono(784, 0.16, 'sine', 0.32);
    reproducirTono(1046, 0.32, 'sine', 0.48);
}

function actualizarBotonSonido() {
    if (botonSonido === null) {
        return;
    }
    if (sonidoActivo === true) {
        botonSonido.textContent = 'Sonido: si';
        botonSonido.setAttribute('aria-pressed', 'true');
    } else {
        botonSonido.textContent = 'Sonido: no';
        botonSonido.setAttribute('aria-pressed', 'false');
    }
}

function alternarSonido() {
    sonidoActivo = !sonidoActivo;
    guardarPreferenciaSonido(sonidoActivo);
    actualizarBotonSonido();
    if (sonidoActivo === true) {
        sonarCarta();
    }
}

function iniciarSonidos() {
    sonidoActivo = leerPreferenciaSonido();
    actualizarBotonSonido();
    if (botonSonido !== null) {
        botonSonido.addEventListener('click', alternarSonido);
    }
}

iniciarSonidos();
