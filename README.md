# Copa Memotest

Juego de memoria (memotest) desarrollado como proyecto final de la materia **Desarrollo y Arquitecturas Web**.
Hecho con HTML5, CSS3 y JavaScript ES5, sin frameworks ni librerias externas.

- **Jugar online:** https://fernandoalmansa.github.io/Final_DAW_Almansa_Fernando/
- **Repositorio:** https://github.com/FernandoAlmansa/Final_DAW_Almansa_Fernando

## Descripcion del juego

El tablero se arma dinamicamente con cartas dadas vuelta. En cada turno el jugador descubre dos cartas
buscando dos escudos iguales. Si coinciden quedan descubiertas y suman puntos; si no coinciden se ocultan
de nuevo y se aplica una penalizacion. La partida termina cuando se encuentran todos los pares del tablero.

## Tematica

Escudos de clubes de futbol. Los dieciocho escudos son **ficticios y originales**, dibujados en SVG
especialmente para este trabajo, para no usar marcas ni imagenes protegidas. La estetica acompana la
tematica: paleta de noche de estadio, tipografia condensada de cartel y un marcador que imita un tablero
electronico.

## Reglas

1. El jugador ingresa su nombre (minimo 3 caracteres, letras, numeros y espacios) y elige un nivel.
2. Las cartas se mezclan al azar en cada partida.
3. Se descubren dos cartas por turno. No se puede elegir la misma carta dos veces en el turno,
   ni una carta ya emparejada, ni una tercera carta mientras dos cartas erroneas siguen visibles.
4. El cronometro arranca cuando se descubre la primera carta y se detiene al terminar el tablero.
5. La partida termina cuando se encuentran todos los pares.

## Niveles

| Nivel   | Tablero | Cartas | Pares | Penalizacion por error | Bonus por completar |
| ------- | ------- | ------ | ----- | ---------------------- | ------------------- |
| Facil   | 4 x 4   | 16     | 8     | 10 puntos              | 300 puntos          |
| Medio   | 5 x 4   | 20     | 10    | 20 puntos              | 450 puntos          |
| Dificil | 6 x 6   | 36     | 18    | 30 puntos              | 600 puntos          |

Ademas existe un **modo progresivo**: se empieza en facil y, al completar cada tablero, se avanza al
siguiente nivel acumulando el puntaje. Al terminar el nivel dificil se muestra el resultado general.

## Sistema de puntaje

Durante la partida:

- **Par correcto:** +100 puntos.
- **Bonus por racha:** +25 puntos extra por cada acierto consecutivo despues del primero, con tope de +100.
  (segundo acierto seguido +25, tercero +50, cuarto +75, quinto o mas +100).
- **Error:** se resta la penalizacion del nivel (10 / 20 / 30 puntos).
- **Errores consecutivos:** la penalizacion se multiplica por la cantidad de errores seguidos,
  con tope de tres veces la penalizacion base. La racha de errores se corta con el primer acierto.
- **Tiempo:** -1 punto por cada segundo transcurrido.

Al completar el tablero se suman los bonus de cierre:

- **Bonus por completar el nivel:** +300 en facil, +450 en medio, +600 en dificil.
- **Bonus por rapidez:** +200 si se termina en menos de `pares x 6` segundos, +100 si se termina en
  menos de `pares x 9` segundos.
- **Bonus por precision:** +150 si se usaron como maximo `pares x 1,5` intentos, +75 si se usaron
  como maximo `pares x 2` intentos.

El puntaje nunca baja de cero: cada operacion pasa por una funcion que limita el minimo en 0, asi que
nunca aparecen valores negativos ni incoherentes. En modo progresivo el puntaje final es la suma de los
puntajes de los tres niveles.

## Funcionalidades implementadas

**Obligatorias**

- Validacion del nombre y del nivel con JavaScript (el formulario usa `novalidate`, no depende del HTML).
- Tablero generado dinamicamente y mezclado con el algoritmo Fisher-Yates.
- Control de turnos: maximo dos cartas por turno, sin repetir carta ni tocar pares ya resueltos,
  y tablero bloqueado mientras se muestran dos cartas erroneas.
- Marcador en vivo con intentos, pares, errores, puntaje y tiempo.
- Temporizador que arranca con la primera carta, se detiene al ganar y vuelve a cero al reiniciar.
- Deteccion automatica del fin de partida y modal con nombre, nivel, intentos, errores, tiempo y puntaje.
- Reinicio de la partida sin recargar la pagina y opcion para cambiar jugador o nivel.
- Sin `alert`, `prompt` ni `confirm`: todos los mensajes son modales o avisos dentro de la interfaz.
- Pagina de contacto con validacion propia y apertura del cliente de correo mediante `mailto`.
- Diseno responsive con Flexbox para desktop, tablet y mobile.

**Deseadas**

- Ranking guardado en LocalStorage con nombre, puntaje, nivel, intentos, errores, fecha y duracion.
- Ordenamiento del ranking por puntaje, fecha, duracion o nivel, y borrado con modal de confirmacion propio.
- Modo progresivo con mensaje intermedio entre niveles y resultado final general.
- Sistema avanzado de puntaje: racha, penalizacion progresiva, bonus por rapidez y por precision.
- Modo claro y modo oscuro, con la preferencia recordada en LocalStorage.
- Sonidos generados con la Web Audio API (sin archivos externos ni licencias de terceros) y boton para
  activarlos o desactivarlos, tambien recordado en LocalStorage.
- Accesibilidad: navegacion por teclado, foco visible, textos alternativos en las imagenes,
  estados de carta indicados con simbolo ademas de color y respeto por `prefers-reduced-motion`.

## Estructura del proyecto

```
copa-memotest/
├── index.html            Pagina del juego
├── contacto.html         Pagina de contacto
├── css/
│   ├── reset.css         Normalizacion de estilos entre navegadores
│   └── estilos.css       Estilos del proyecto
├── js/
│   ├── estado.js         Estado global, configuracion de niveles y datos de escudos
│   ├── tema.js           Modo claro / oscuro
│   ├── sonidos.js        Sonidos del juego
│   ├── almacenamiento.js Lectura y escritura del ranking en LocalStorage
│   ├── validaciones.js   Funciones puras de validacion
│   ├── interfaz.js       Manipulacion del DOM, marcador, modales y ranking
│   ├── puntaje.js        Calculo de puntos, penalizaciones y bonus
│   ├── temporizador.js   Cronometro de la partida
│   ├── tablero.js        Generacion y mezcla del tablero
│   ├── logica.js         Reglas del juego y flujo de la partida
│   ├── eventos.js        Registro de eventos de la pagina del juego
│   └── contacto.js       Eventos y validaciones del formulario de contacto
├── img/                  Escudos en formato SVG
├── .gitignore
└── README.md
```

Los archivos se cargan al final del `body` en orden de dependencia: primero el estado y los modulos de
apoyo, despues la interfaz y por ultimo la logica y los eventos. De esa forma, cuando una funcion se
ejecuta, todo lo que necesita ya esta definido.

## Convenciones de codigo

- Todo el proyecto esta escrito en espanol, sin mezclar idiomas.
- Archivos y carpetas en **kebab-case**; variables y funciones en **camelCase**; constantes globales en
  mayusculas con guion bajo.
- Clases CSS con la convencion `bloque__elemento--modificador`.
- JavaScript en modo estricto (`'use strict';`), solo sintaxis ES5: `var`, funciones nominadas,
  concatenacion de strings, sin arrow functions, sin template literals y sin modulos.
- Comparaciones siempre con `===` y `!==`.
- Comillas simples en JavaScript y punto y coma en todas las sentencias.
- Eventos manejados unicamente con `addEventListener`, sin atributos `onclick` en el HTML.
- CSS con Flexbox, sin Grid ni Float y colores siempre en hexadecimal.
- Reglas CSS ordenadas por tipo de selector: elementos, pseudoclases, clases, selectores
  compuestos y media queries al final del archivo.
- Propiedades ordenadas dentro de cada regla: display, position, flex, box model, background,
  texto, fuentes, transiciones y el resto.
- La logica del juego esta separada de la manipulacion visual: `logica.js` decide y `interfaz.js` dibuja.

## Como ejecutarlo localmente

Al no usar dependencias, alcanza con abrir `index.html` en el navegador. Para que los SVG y el
LocalStorage se comporten igual que en produccion se recomienda levantar un servidor simple:

```
python3 -m http.server 8000
```

Y entrar a `http://localhost:8000`.

## Autor

Proyecto individual para la mesa de examen final de Desarrollo y Arquitecturas Web.

Nombre y apellido: Fernando Almansa
Comision: (completar)
