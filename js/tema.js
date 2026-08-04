'use strict';

var CLAVE_TEMA = 'memotest-tema';
var TEMA_OSCURO = 'oscuro';
var TEMA_CLARO = 'claro';
var botonTema = document.getElementById('boton-tema');

function leerTemaGuardado() {
    var guardado = null;
    try {
        guardado = window.localStorage.getItem(CLAVE_TEMA);
    } catch (error) {
        guardado = null;
    }
    if (guardado !== TEMA_CLARO && guardado !== TEMA_OSCURO) {
        return TEMA_OSCURO;
    }
    return guardado;
}

function guardarTema(tema) {
    try {
        window.localStorage.setItem(CLAVE_TEMA, tema);
    } catch (error) {
        return false;
    }
    return true;
}

function aplicarTema(tema) {
    if (tema === TEMA_CLARO) {
        document.body.classList.remove('tema-oscuro');
        document.body.classList.add('tema-claro');
    } else {
        document.body.classList.remove('tema-claro');
        document.body.classList.add('tema-oscuro');
    }
    if (botonTema !== null) {
        if (tema === TEMA_CLARO) {
            botonTema.textContent = 'Modo oscuro';
        } else {
            botonTema.textContent = 'Modo claro';
        }
    }
}

function alternarTema() {
    var temaNuevo = TEMA_CLARO;
    if (document.body.classList.contains('tema-claro') === true) {
        temaNuevo = TEMA_OSCURO;
    }
    aplicarTema(temaNuevo);
    guardarTema(temaNuevo);
}

function iniciarTema() {
    aplicarTema(leerTemaGuardado());
    if (botonTema !== null) {
        botonTema.addEventListener('click', alternarTema);
    }
}

iniciarTema();
