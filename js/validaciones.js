'use strict';

var LARGO_MINIMO_NOMBRE = 3;
var LARGO_MAXIMO_NOMBRE = 20;
var LARGO_MINIMO_MENSAJE = 6;
var PATRON_NOMBRE = /^[a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ ]+$/;
var PATRON_MAIL = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
var NIVELES_VALIDOS = ['facil', 'medio', 'dificil'];

function limpiarTexto(texto) {
    if (typeof texto !== 'string') {
        return '';
    }
    return texto.replace(/\s+/g, ' ').trim();
}

function validarNombreJugador(texto) {
    var nombre = limpiarTexto(texto);
    if (nombre.length === 0) {
        return { valido: false, mensaje: 'Escribi tu nombre para poder jugar.' };
    }
    if (nombre.length < LARGO_MINIMO_NOMBRE) {
        return { valido: false, mensaje: 'El nombre necesita al menos 3 caracteres.' };
    }
    if (nombre.length > LARGO_MAXIMO_NOMBRE) {
        return { valido: false, mensaje: 'El nombre no puede superar los 20 caracteres.' };
    }
    if (PATRON_NOMBRE.test(nombre) === false) {
        return { valido: false, mensaje: 'Usa solamente letras, numeros y espacios.' };
    }
    return { valido: true, mensaje: '', valor: nombre };
}

function validarNivel(nivel) {
    if (typeof nivel !== 'string' || NIVELES_VALIDOS.indexOf(nivel) === -1) {
        return { valido: false, mensaje: 'Elegi un nivel de dificultad.' };
    }
    return { valido: true, mensaje: '', valor: nivel };
}

function validarNombreContacto(texto) {
    var nombre = limpiarTexto(texto);
    if (nombre.length === 0) {
        return { valido: false, mensaje: 'Escribi tu nombre para que sepamos quien nos escribe.' };
    }
    if (nombre.length < LARGO_MINIMO_NOMBRE) {
        return { valido: false, mensaje: 'El nombre necesita al menos 3 caracteres.' };
    }
    if (PATRON_NOMBRE.test(nombre) === false) {
        return { valido: false, mensaje: 'El nombre tiene que ser alfanumerico.' };
    }
    return { valido: true, mensaje: '', valor: nombre };
}

function validarMail(texto) {
    var mail = limpiarTexto(texto);
    if (mail.length === 0) {
        return { valido: false, mensaje: 'Escribi tu direccion de mail.' };
    }
    if (PATRON_MAIL.test(mail) === false) {
        return { valido: false, mensaje: 'El mail tiene que tener el formato nombre@dominio.com.' };
    }
    return { valido: true, mensaje: '', valor: mail };
}

function validarMensaje(texto) {
    var mensaje = limpiarTexto(texto);
    if (mensaje.length === 0) {
        return { valido: false, mensaje: 'Escribi tu mensaje antes de enviarlo.' };
    }
    if (mensaje.length < LARGO_MINIMO_MENSAJE) {
        return { valido: false, mensaje: 'El mensaje necesita mas de 5 caracteres.' };
    }
    return { valido: true, mensaje: '', valor: mensaje };
}

function hayEscudosSuficientes(cantidadDisponible, paresNecesarios) {
    if (typeof cantidadDisponible !== 'number' || typeof paresNecesarios !== 'number') {
        return false;
    }
    return cantidadDisponible >= paresNecesarios;
}

function esCantidadPar(cantidad) {
    return typeof cantidad === 'number' && cantidad > 0 && cantidad % 2 === 0;
}
