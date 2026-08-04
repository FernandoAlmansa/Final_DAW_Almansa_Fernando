'use strict';

var pantallaInicio = document.getElementById('pantalla-inicio');
var pantallaJuego = document.getElementById('pantalla-juego');
var formInicio = document.getElementById('form-inicio');
var campoNombre = document.getElementById('campo-nombre');
var errorNombre = document.getElementById('error-nombre');
var errorNivel = document.getElementById('error-nivel');
var campoProgresivo = document.getElementById('campo-progresivo');
var avisoJuego = document.getElementById('aviso-juego');
var tableroElemento = document.getElementById('tablero');
var datoJugador = document.getElementById('dato-jugador');
var datoNivel = document.getElementById('dato-nivel');
var datoPares = document.getElementById('dato-pares');
var datoIntentos = document.getElementById('dato-intentos');
var datoErrores = document.getElementById('dato-errores');
var datoPuntaje = document.getElementById('dato-puntaje');
var datoTiempo = document.getElementById('dato-tiempo');
var modalResultado = document.getElementById('modal-resultado');
var volantaResultado = document.getElementById('volanta-resultado');
var tituloResultado = document.getElementById('titulo-resultado');
var resumenResultado = document.getElementById('resumen-resultado');
var detallePuntaje = document.getElementById('detalle-puntaje');
var modalNivel = document.getElementById('modal-nivel');
var tituloNivel = document.getElementById('titulo-nivel');
var resumenNivel = document.getElementById('resumen-nivel');
var modalRanking = document.getElementById('modal-ranking');
var cuerpoRanking = document.getElementById('cuerpo-ranking');
var tablaRanking = document.getElementById('tabla-ranking');
var rankingVacio = document.getElementById('ranking-vacio');
var selectorOrden = document.getElementById('selector-orden');
var modalConfirmar = document.getElementById('modal-confirmar');
var modalAyuda = document.getElementById('modal-ayuda');

function mostrarElemento(elemento) {
    if (elemento !== null) {
        elemento.classList.remove('esta-oculto');
    }
}

function ocultarElemento(elemento) {
    if (elemento !== null) {
        elemento.classList.add('esta-oculto');
    }
}

function mostrarError(elementoError, control, mensaje) {
    if (elementoError !== null) {
        elementoError.textContent = mensaje;
        mostrarElemento(elementoError);
    }
    if (control !== null) {
        control.classList.add('campo__control--invalido');
    }
}

function limpiarError(elementoError, control) {
    if (elementoError !== null) {
        elementoError.textContent = '';
        ocultarElemento(elementoError);
    }
    if (control !== null) {
        control.classList.remove('campo__control--invalido');
    }
}

function abrirModal(modal) {
    mostrarElemento(modal);
}

function cerrarModal(modal) {
    ocultarElemento(modal);
}

function cerrarTodosLosModales() {
    cerrarModal(modalResultado);
    cerrarModal(modalNivel);
    cerrarModal(modalRanking);
    cerrarModal(modalConfirmar);
    cerrarModal(modalAyuda);
}

function completarConCero(numero) {
    if (numero < 10) {
        return '0' + numero;
    }
    return '' + numero;
}

function formatearTiempo(segundos) {
    var minutos = Math.floor(segundos / 60);
    var resto = segundos % 60;
    return completarConCero(minutos) + ':' + completarConCero(resto);
}

function formatearFecha(marca) {
    var fecha = new Date(marca);
    return completarConCero(fecha.getDate()) + '/' +
        completarConCero(fecha.getMonth() + 1) + '/' +
        fecha.getFullYear() + ' ' +
        completarConCero(fecha.getHours()) + ':' +
        completarConCero(fecha.getMinutes());
}

function mostrarAviso(texto) {
    if (avisoJuego !== null) {
        avisoJuego.textContent = texto;
    }
}

function actualizarMarcador() {
    var nivel = obtenerNivel(partida.nivel);
    datoJugador.textContent = partida.jugador;
    datoNivel.textContent = nivel.nombre;
    datoPares.textContent = partida.paresEncontrados + ' / ' + partida.paresTotales;
    datoIntentos.textContent = partida.intentos;
    datoErrores.textContent = partida.errores;
    datoPuntaje.textContent = partida.puntajeAcumulado + partida.puntaje;
    datoTiempo.textContent = formatearTiempo(partida.segundos);
}

function mostrarPantallaInicio() {
    mostrarElemento(pantallaInicio);
    ocultarElemento(pantallaJuego);
}

function mostrarPantallaJuego() {
    ocultarElemento(pantallaInicio);
    mostrarElemento(pantallaJuego);
}

function crearItemResumen(clave, valor) {
    var item = document.createElement('li');
    var textoClave = document.createElement('span');
    var textoValor = document.createElement('span');
    item.className = 'resumen__item';
    textoClave.className = 'resumen__clave';
    textoClave.textContent = clave;
    textoValor.className = 'resumen__valor';
    textoValor.textContent = valor;
    item.appendChild(textoClave);
    item.appendChild(textoValor);
    return item;
}

function pintarResumen(contenedor, filas) {
    var i = 0;
    contenedor.innerHTML = '';
    for (i = 0; i < filas.length; i = i + 1) {
        contenedor.appendChild(crearItemResumen(filas[i].clave, filas[i].valor));
    }
}

function mostrarResumenNivel(datos) {
    var filas = [
        { clave: 'Nivel completado', valor: datos.nivel },
        { clave: 'Puntaje del nivel', valor: datos.puntaje },
        { clave: 'Puntaje acumulado', valor: datos.acumulado },
        { clave: 'Tiempo del nivel', valor: formatearTiempo(datos.segundos) }
    ];
    tituloNivel.textContent = 'Nivel ' + datos.nivel + ' superado';
    pintarResumen(resumenNivel, filas);
    abrirModal(modalNivel);
}

function mostrarResultadoFinal(datos) {
    var filas = [
        { clave: 'Jugador', valor: datos.jugador },
        { clave: 'Nivel', valor: datos.nivel },
        { clave: 'Intentos', valor: datos.intentos },
        { clave: 'Errores', valor: datos.errores },
        { clave: 'Tiempo total', valor: formatearTiempo(datos.segundos) },
        { clave: 'Puntaje final', valor: datos.puntaje }
    ];
    volantaResultado.textContent = 'Partida terminada';
    tituloResultado.textContent = 'Ganaste, ' + datos.jugador;
    pintarResumen(resumenResultado, filas);
    detallePuntaje.textContent = datos.detalle;
    abrirModal(modalResultado);
}

function compararPorPuntaje(uno, otro) {
    return otro.puntaje - uno.puntaje;
}

function compararPorFecha(uno, otro) {
    return otro.fecha - uno.fecha;
}

function compararPorDuracion(uno, otro) {
    return uno.segundos - otro.segundos;
}

function compararPorNivel(uno, otro) {
    var posicionUno = ORDEN_NIVELES.indexOf(uno.nivel);
    var posicionOtro = ORDEN_NIVELES.indexOf(otro.nivel);
    if (posicionOtro !== posicionUno) {
        return posicionOtro - posicionUno;
    }
    return otro.puntaje - uno.puntaje;
}

function ordenarRanking(lista, criterio) {
    if (criterio === 'fecha') {
        return lista.sort(compararPorFecha);
    }
    if (criterio === 'duracion') {
        return lista.sort(compararPorDuracion);
    }
    if (criterio === 'nivel') {
        return lista.sort(compararPorNivel);
    }
    return lista.sort(compararPorPuntaje);
}

function crearCeldaTexto(texto) {
    var celda = document.createElement('td');
    celda.textContent = texto;
    return celda;
}

function crearFilaRanking(registro, posicion) {
    var fila = document.createElement('tr');
    var nivel = obtenerNivel(registro.nivel);
    var etiquetaNivel = nivel.nombre;
    if (registro.progresivo === true) {
        etiquetaNivel = 'Progresivo';
    }
    fila.className = 'tabla__fila';
    if (posicion <= 3) {
        fila.className = 'tabla__fila tabla__fila--podio';
    }
    fila.appendChild(crearCeldaTexto(posicion));
    fila.appendChild(crearCeldaTexto(registro.jugador));
    fila.appendChild(crearCeldaTexto(etiquetaNivel));
    fila.appendChild(crearCeldaTexto(registro.puntaje));
    fila.appendChild(crearCeldaTexto(registro.intentos));
    fila.appendChild(crearCeldaTexto(registro.errores));
    fila.appendChild(crearCeldaTexto(formatearTiempo(registro.segundos)));
    fila.appendChild(crearCeldaTexto(formatearFecha(registro.fecha)));
    return fila;
}

function renderizarRanking() {
    var lista = obtenerRanking();
    var criterio = 'puntaje';
    var i = 0;
    if (selectorOrden !== null) {
        criterio = selectorOrden.value;
    }
    cuerpoRanking.innerHTML = '';
    if (lista.length === 0) {
        mostrarElemento(rankingVacio);
        ocultarElemento(tablaRanking);
        return;
    }
    ocultarElemento(rankingVacio);
    mostrarElemento(tablaRanking);
    lista = ordenarRanking(lista, criterio);
    for (i = 0; i < lista.length; i = i + 1) {
        cuerpoRanking.appendChild(crearFilaRanking(lista[i], i + 1));
    }
}
