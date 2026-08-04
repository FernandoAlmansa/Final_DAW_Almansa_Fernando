'use strict';

var idEsperaOcultar = null;

function cancelarEspera() {
    if (idEsperaOcultar !== null) {
        window.clearTimeout(idEsperaOcultar);
        idEsperaOcultar = null;
    }
}

function bloquearTablero() {
    partida.bloqueado = true;
    tableroElemento.classList.add('tablero--bloqueado');
}

function desbloquearTablero() {
    partida.bloqueado = false;
    tableroElemento.classList.remove('tablero--bloqueado');
}

function limpiarSeleccion() {
    partida.primeraCarta = null;
    partida.segundaCarta = null;
}

function esCartaJugable(carta) {
    if (carta === null || carta.classList.contains('carta--acertada') === true) {
        return false;
    }
    if (carta === partida.primeraCarta) {
        return false;
    }
    return true;
}

function revelarCarta(carta) {
    var imagen = carta.querySelector('.carta__imagen');
    carta.classList.add('carta--revelada');
    carta.setAttribute('aria-label', imagen.alt);
}

function ocultarCarta(carta) {
    var indice = carta.getAttribute('data-indice');
    carta.classList.remove('carta--revelada');
    carta.classList.remove('carta--fallada');
    carta.setAttribute('aria-label', 'Carta ' + (Number(indice) + 1) + ' sin descubrir');
}

function marcarCartaAcertada(carta) {
    var imagen = carta.querySelector('.carta__imagen');
    carta.classList.add('carta--acertada');
    carta.disabled = true;
    carta.setAttribute('aria-label', imagen.alt + '. Par encontrado.');
}

function ocultarCartasFallidas() {
    if (partida.primeraCarta !== null) {
        ocultarCarta(partida.primeraCarta);
    }
    if (partida.segundaCarta !== null) {
        ocultarCarta(partida.segundaCarta);
    }
    limpiarSeleccion();
    desbloquearTablero();
    idEsperaOcultar = null;
    mostrarAviso('Segui buscando pares.');
}

function sumarCampo(lista, campo) {
    var total = 0;
    var i = 0;
    for (i = 0; i < lista.length; i = i + 1) {
        total = total + lista[i][campo];
    }
    return total;
}

function guardarResultadoFinal(resultado) {
    agregarResultado({
        jugador: resultado.jugador,
        nivel: resultado.nivel,
        progresivo: resultado.progresivo,
        puntaje: resultado.puntaje,
        intentos: resultado.intentos,
        errores: resultado.errores,
        segundos: resultado.segundos,
        fecha: Date.now()
    });
}

function cerrarPartida() {
    var nivel = obtenerNivel(partida.nivel);
    var resultado = {
        jugador: partida.jugador,
        nivel: partida.nivel,
        progresivo: partida.progresivo,
        puntaje: sumarCampo(partida.nivelesJugados, 'puntaje'),
        intentos: sumarCampo(partida.nivelesJugados, 'intentos'),
        errores: sumarCampo(partida.nivelesJugados, 'errores'),
        segundos: sumarCampo(partida.nivelesJugados, 'segundos')
    };
    var etiquetaNivel = nivel.nombre;
    if (partida.progresivo === true) {
        etiquetaNivel = 'Progresivo completo';
    }
    guardarResultadoFinal(resultado);
    mostrarResultadoFinal({
        jugador: resultado.jugador,
        nivel: etiquetaNivel,
        intentos: resultado.intentos,
        errores: resultado.errores,
        segundos: resultado.segundos,
        puntaje: resultado.puntaje,
        detalle: partida.detalleUltimoNivel
    });
}

function terminarNivel() {
    var cierre = calcularCierreDeNivel();
    var siguiente = nivelSiguiente(partida.nivel);
    detenerTemporizador();
    partida.puntaje = cierre.total;
    partida.activa = false;
    partida.detalleUltimoNivel = armarDetallePuntaje(cierre);
    partida.nivelesJugados.push({
        nivel: partida.nivel,
        puntaje: partida.puntaje,
        intentos: partida.intentos,
        errores: partida.errores,
        segundos: partida.segundos
    });
    bloquearTablero();
    actualizarMarcador();
    sonarVictoria();
    if (partida.progresivo === true && siguiente !== null) {
        mostrarAviso('Nivel superado. Prepara el siguiente.');
        mostrarResumenNivel({
            nivel: obtenerNivel(partida.nivel).nombre,
            puntaje: partida.puntaje,
            acumulado: partida.puntajeAcumulado + partida.puntaje,
            segundos: partida.segundos
        });
        return;
    }
    mostrarAviso('Encontraste todos los pares.');
    cerrarPartida();
}

function procesarAcierto() {
    var ganancia = 0;
    partida.paresEncontrados = partida.paresEncontrados + 1;
    partida.racha = partida.racha + 1;
    partida.erroresSeguidos = 0;
    ganancia = sumarPuntosPorAcierto();
    marcarCartaAcertada(partida.primeraCarta);
    marcarCartaAcertada(partida.segundaCarta);
    limpiarSeleccion();
    desbloquearTablero();
    actualizarMarcador();
    sonarAcierto();
    mostrarAviso('Par encontrado. Sumaste ' + ganancia + ' puntos.');
    if (partida.paresEncontrados === partida.paresTotales) {
        terminarNivel();
    }
}

function procesarError() {
    var perdida = 0;
    partida.errores = partida.errores + 1;
    partida.erroresSeguidos = partida.erroresSeguidos + 1;
    partida.racha = 0;
    perdida = restarPuntosPorError();
    partida.primeraCarta.classList.add('carta--fallada');
    partida.segundaCarta.classList.add('carta--fallada');
    actualizarMarcador();
    sonarError();
    mostrarAviso('No coinciden. Perdiste ' + perdida + ' puntos.');
    idEsperaOcultar = window.setTimeout(ocultarCartasFallidas, DEMORA_OCULTAR);
}

function verificarPar() {
    var escudoUno = partida.primeraCarta.getAttribute('data-escudo');
    var escudoDos = partida.segundaCarta.getAttribute('data-escudo');
    if (escudoUno === escudoDos) {
        procesarAcierto();
        return;
    }
    procesarError();
}

function seleccionarCarta(carta) {
    if (partida.activa === false || partida.bloqueado === true) {
        return;
    }
    if (esCartaJugable(carta) === false) {
        return;
    }
    iniciarTemporizador();
    revelarCarta(carta);
    sonarCarta();
    if (partida.primeraCarta === null) {
        partida.primeraCarta = carta;
        mostrarAviso('Elegi la segunda carta del turno.');
        return;
    }
    partida.segundaCarta = carta;
    partida.intentos = partida.intentos + 1;
    bloquearTablero();
    actualizarMarcador();
    verificarPar();
}

function prepararNivel() {
    cancelarEspera();
    reiniciarContadores();
    if (generarTablero() === false) {
        return false;
    }
    reiniciarTemporizador();
    partida.activa = true;
    desbloquearTablero();
    actualizarMarcador();
    mostrarAviso('Toca una carta para arrancar el cronometro.');
    return true;
}

function comenzarPartida(jugador, nivel, progresivo) {
    reiniciarPartidaCompleta(jugador, nivel, progresivo);
    if (prepararNivel() === false) {
        return false;
    }
    mostrarPantallaJuego();
    return true;
}

function reiniciarPartida() {
    detenerTemporizador();
    partida.puntajeAcumulado = 0;
    partida.nivelesJugados = [];
    if (partida.progresivo === true) {
        partida.nivel = ORDEN_NIVELES[0];
    }
    prepararNivel();
}

function pasarAlSiguienteNivel() {
    var siguiente = nivelSiguiente(partida.nivel);
    if (siguiente === null) {
        return;
    }
    cerrarModal(modalNivel);
    partida.puntajeAcumulado = partida.puntajeAcumulado + partida.puntaje;
    partida.nivel = siguiente;
    prepararNivel();
}

function volverAlInicio() {
    detenerTemporizador();
    cancelarEspera();
    limpiarTablero();
    partida.activa = false;
    partida.bloqueado = true;
    limpiarSeleccion();
    mostrarPantallaInicio();
}
