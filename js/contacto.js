'use strict';

var MAIL_DESTINO = 'copa.memotest@gmail.com';
var formContacto = document.getElementById('form-contacto');
var campoNombreContacto = document.getElementById('campo-nombre-contacto');
var campoMail = document.getElementById('campo-mail');
var campoMensaje = document.getElementById('campo-mensaje');
var errorNombreContacto = document.getElementById('error-nombre-contacto');
var errorMail = document.getElementById('error-mail');
var errorMensaje = document.getElementById('error-mensaje');
var avisoContacto = document.getElementById('aviso-contacto');
var botonLimpiar = document.getElementById('boton-limpiar');

function mostrarErrorContacto(elementoError, control, mensaje) {
    elementoError.textContent = mensaje;
    elementoError.classList.remove('esta-oculto');
    control.classList.add('campo__control--invalido');
}

function limpiarErrorContacto(elementoError, control) {
    elementoError.textContent = '';
    elementoError.classList.add('esta-oculto');
    control.classList.remove('campo__control--invalido');
}

function limpiarTodosLosErrores() {
    limpiarErrorContacto(errorNombreContacto, campoNombreContacto);
    limpiarErrorContacto(errorMail, campoMail);
    limpiarErrorContacto(errorMensaje, campoMensaje);
    avisoContacto.classList.add('esta-oculto');
}

function mostrarAvisoContacto(texto) {
    avisoContacto.textContent = texto;
    avisoContacto.classList.remove('esta-oculto');
}

function armarEnlaceMail(nombre, mail, mensaje) {
    var asunto = 'Copa Memotest: mensaje de ' + nombre;
    var cuerpo = mensaje + '\n\nEnviado por: ' + nombre + '\nMail de contacto: ' + mail;
    return 'mailto:' + MAIL_DESTINO +
        '?subject=' + encodeURIComponent(asunto) +
        '&body=' + encodeURIComponent(cuerpo);
}

function manejarEnvioContacto(evento) {
    var revisionNombre = validarNombreContacto(campoNombreContacto.value);
    var revisionMail = validarMail(campoMail.value);
    var revisionMensaje = validarMensaje(campoMensaje.value);
    var hayErrores = false;
    evento.preventDefault();
    limpiarTodosLosErrores();
    if (revisionNombre.valido === false) {
        mostrarErrorContacto(errorNombreContacto, campoNombreContacto, revisionNombre.mensaje);
        hayErrores = true;
    }
    if (revisionMail.valido === false) {
        mostrarErrorContacto(errorMail, campoMail, revisionMail.mensaje);
        hayErrores = true;
    }
    if (revisionMensaje.valido === false) {
        mostrarErrorContacto(errorMensaje, campoMensaje, revisionMensaje.mensaje);
        hayErrores = true;
    }
    if (hayErrores === true) {
        mostrarAvisoContacto('Revisa los campos marcados para poder enviar el mensaje.');
        return;
    }
    mostrarAvisoContacto('Abrimos tu cliente de correo con el mensaje listo para enviar.');
    window.location.href = armarEnlaceMail(revisionNombre.valor, revisionMail.valor, revisionMensaje.valor);
}

function manejarLimpieza() {
    campoNombreContacto.value = '';
    campoMail.value = '';
    campoMensaje.value = '';
    limpiarTodosLosErrores();
    campoNombreContacto.focus();
}

function manejarEscrituraContacto() {
    avisoContacto.classList.add('esta-oculto');
}

function iniciarContacto() {
    formContacto.addEventListener('submit', manejarEnvioContacto);
    botonLimpiar.addEventListener('click', manejarLimpieza);
    campoNombreContacto.addEventListener('input', manejarEscrituraContacto);
    campoMail.addEventListener('input', manejarEscrituraContacto);
    campoMensaje.addEventListener('input', manejarEscrituraContacto);
}

iniciarContacto();
