'use strict';

var FACTOR_RAPIDEZ_ALTA = 6;
var FACTOR_RAPIDEZ_MEDIA = 9;
var BONUS_RAPIDEZ_ALTA = 200;
var BONUS_RAPIDEZ_MEDIA = 100;
var FACTOR_PRECISION_ALTA = 1.5;
var FACTOR_PRECISION_MEDIA = 2;
var BONUS_PRECISION_ALTA = 150;
var BONUS_PRECISION_MEDIA = 75;

function limitarPuntaje(valor) {
    if (valor < 0) {
        return 0;
    }
    return valor;
}

function calcularBonusRacha(racha) {
    var bonus = 0;
    if (racha <= 1) {
        return 0;
    }
    bonus = (racha - 1) * PUNTOS_POR_RACHA;
    if (bonus > TOPE_BONUS_RACHA) {
        return TOPE_BONUS_RACHA;
    }
    return bonus;
}

function calcularPenalizacion(erroresSeguidos, penalizacionBase) {
    var multiplicador = erroresSeguidos;
    if (multiplicador < 1) {
        multiplicador = 1;
    }
    if (multiplicador > TOPE_MULTIPLICADOR_ERROR) {
        multiplicador = TOPE_MULTIPLICADOR_ERROR;
    }
    return penalizacionBase * multiplicador;
}

function sumarPuntosPorAcierto() {
    var ganancia = PUNTOS_POR_PAR + calcularBonusRacha(partida.racha);
    partida.puntaje = limitarPuntaje(partida.puntaje + ganancia);
    return ganancia;
}

function restarPuntosPorError() {
    var nivel = obtenerNivel(partida.nivel);
    var perdida = calcularPenalizacion(partida.erroresSeguidos, nivel.penalizacion);
    partida.puntaje = limitarPuntaje(partida.puntaje - perdida);
    return perdida;
}

function descontarPuntoPorSegundo() {
    partida.puntaje = limitarPuntaje(partida.puntaje - PUNTOS_POR_SEGUNDO);
}

function calcularBonusRapidez(paresTotales, segundos) {
    if (segundos <= paresTotales * FACTOR_RAPIDEZ_ALTA) {
        return BONUS_RAPIDEZ_ALTA;
    }
    if (segundos <= paresTotales * FACTOR_RAPIDEZ_MEDIA) {
        return BONUS_RAPIDEZ_MEDIA;
    }
    return 0;
}

function calcularBonusPrecision(paresTotales, intentos) {
    if (intentos <= Math.ceil(paresTotales * FACTOR_PRECISION_ALTA)) {
        return BONUS_PRECISION_ALTA;
    }
    if (intentos <= Math.ceil(paresTotales * FACTOR_PRECISION_MEDIA)) {
        return BONUS_PRECISION_MEDIA;
    }
    return 0;
}

function calcularCierreDeNivel() {
    var nivel = obtenerNivel(partida.nivel);
    var bonusRapidez = calcularBonusRapidez(partida.paresTotales, partida.segundos);
    var bonusPrecision = calcularBonusPrecision(partida.paresTotales, partida.intentos);
    var puntajeParcial = partida.puntaje;
    var total = limitarPuntaje(puntajeParcial + nivel.bonusFinal + bonusRapidez + bonusPrecision);
    return {
        parcial: puntajeParcial,
        bonusFinal: nivel.bonusFinal,
        bonusRapidez: bonusRapidez,
        bonusPrecision: bonusPrecision,
        total: total
    };
}

function armarDetallePuntaje(cierre) {
    return 'Durante el nivel juntaste ' + cierre.parcial +
        ' puntos. Al cerrar sumaste ' + cierre.bonusFinal +
        ' por completar el tablero, ' + cierre.bonusRapidez +
        ' por rapidez y ' + cierre.bonusPrecision + ' por precision.';
}
