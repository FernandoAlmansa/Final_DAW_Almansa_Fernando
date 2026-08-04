'use strict';

var PUNTOS_POR_PAR = 100;
var PUNTOS_POR_RACHA = 25;
var TOPE_BONUS_RACHA = 100;
var TOPE_MULTIPLICADOR_ERROR = 3;
var PUNTOS_POR_SEGUNDO = 1;
var DEMORA_OCULTAR = 900;

var NIVELES = {
    facil: {
        clave: 'facil',
        nombre: 'Facil',
        pares: 8,
        penalizacion: 10,
        bonusFinal: 300,
        clase: 'tablero--facil'
    },
    medio: {
        clave: 'medio',
        nombre: 'Medio',
        pares: 10,
        penalizacion: 20,
        bonusFinal: 450,
        clase: 'tablero--medio'
    },
    dificil: {
        clave: 'dificil',
        nombre: 'Dificil',
        pares: 18,
        penalizacion: 30,
        bonusFinal: 600,
        clase: 'tablero--dificil'
    }
};

var ORDEN_NIVELES = ['facil', 'medio', 'dificil'];

var ESCUDOS = [
    { id: 1, nombre: 'Aurora Unida', imagen: 'img/escudo-01.svg' },
    { id: 2, nombre: 'Delta Rosario', imagen: 'img/escudo-02.svg' },
    { id: 3, nombre: 'Monte Alto', imagen: 'img/escudo-03.svg' },
    { id: 4, nombre: 'Puerto Sur', imagen: 'img/escudo-04.svg' },
    { id: 5, nombre: 'Ferro Antiguo', imagen: 'img/escudo-05.svg' },
    { id: 6, nombre: 'Nueva Rambla', imagen: 'img/escudo-06.svg' },
    { id: 7, nombre: 'Alba Central', imagen: 'img/escudo-07.svg' },
    { id: 8, nombre: 'Racing del Sol', imagen: 'img/escudo-08.svg' },
    { id: 9, nombre: 'Villa Cordel', imagen: 'img/escudo-09.svg' },
    { id: 10, nombre: 'Costa Brava', imagen: 'img/escudo-10.svg' },
    { id: 11, nombre: 'Sierra Grande', imagen: 'img/escudo-11.svg' },
    { id: 12, nombre: 'Talleres Norte', imagen: 'img/escudo-12.svg' },
    { id: 13, nombre: 'Union Pampa', imagen: 'img/escudo-13.svg' },
    { id: 14, nombre: 'Estrella Roja', imagen: 'img/escudo-14.svg' },
    { id: 15, nombre: 'Barrio Antares', imagen: 'img/escudo-15.svg' },
    { id: 16, nombre: 'Cerro Blanco', imagen: 'img/escudo-16.svg' },
    { id: 17, nombre: 'Litoral Verde', imagen: 'img/escudo-17.svg' },
    { id: 18, nombre: 'Nautico Once', imagen: 'img/escudo-18.svg' }
];

var partida = {
    jugador: '',
    nivel: 'facil',
    progresivo: false,
    activa: false,
    bloqueado: true,
    primeraCarta: null,
    segundaCarta: null,
    intentos: 0,
    errores: 0,
    paresEncontrados: 0,
    paresTotales: 0,
    racha: 0,
    erroresSeguidos: 0,
    puntaje: 0,
    puntajeAcumulado: 0,
    segundos: 0,
    segundosAcumulados: 0,
    detalleUltimoNivel: '',
    nivelesJugados: []
};

function obtenerNivel(clave) {
    if (NIVELES[clave] === undefined) {
        return NIVELES.facil;
    }
    return NIVELES[clave];
}

function nivelSiguiente(clave) {
    var posicion = ORDEN_NIVELES.indexOf(clave);
    if (posicion === -1 || posicion === ORDEN_NIVELES.length - 1) {
        return null;
    }
    return ORDEN_NIVELES[posicion + 1];
}

function reiniciarContadores() {
    var nivel = obtenerNivel(partida.nivel);
    partida.activa = false;
    partida.bloqueado = true;
    partida.primeraCarta = null;
    partida.segundaCarta = null;
    partida.intentos = 0;
    partida.errores = 0;
    partida.paresEncontrados = 0;
    partida.paresTotales = nivel.pares;
    partida.racha = 0;
    partida.erroresSeguidos = 0;
    partida.puntaje = 0;
    partida.segundos = 0;
}

function reiniciarPartidaCompleta(jugador, nivel, progresivo) {
    partida.jugador = jugador;
    partida.nivel = nivel;
    partida.progresivo = progresivo;
    partida.puntajeAcumulado = 0;
    partida.segundosAcumulados = 0;
    partida.nivelesJugados = [];
    reiniciarContadores();
}
