'use strict';

var CLAVE_RANKING = 'memotest-ranking';
var TOPE_RANKING = 25;

function obtenerRanking() {
    var texto = null;
    var lista = [];
    try {
        texto = window.localStorage.getItem(CLAVE_RANKING);
    } catch (error) {
        return [];
    }
    if (texto === null) {
        return [];
    }
    try {
        lista = JSON.parse(texto);
    } catch (error) {
        return [];
    }
    if (Object.prototype.toString.call(lista) !== '[object Array]') {
        return [];
    }
    return lista;
}

function guardarRanking(lista) {
    try {
        window.localStorage.setItem(CLAVE_RANKING, JSON.stringify(lista));
    } catch (error) {
        return false;
    }
    return true;
}

function agregarResultado(resultado) {
    var lista = obtenerRanking();
    lista.push(resultado);
    if (lista.length > TOPE_RANKING) {
        lista = lista.slice(lista.length - TOPE_RANKING, lista.length);
    }
    return guardarRanking(lista);
}

function borrarRanking() {
    try {
        window.localStorage.removeItem(CLAVE_RANKING);
    } catch (error) {
        return false;
    }
    return true;
}
