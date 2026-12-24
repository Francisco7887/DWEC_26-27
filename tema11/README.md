# Tarea 11 · Escribe menos: de JavaScript a jQuery

**Autor:** Francisco Fernández Ortega · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

> **Plantilla de la tarea 11.** Cómo usarla:
>
> 1. Copia esta carpeta en tu repositorio de DWEC y cámbiale el nombre a `tema11`.
> 2. `vanilla.html` y `js/vanilla.js` funcionan ya: son la versión de referencia, con el JavaScript de siempre. **No se tocan.**
> 3. Tu trabajo está en `js/app.js`, donde pone `TODO`: hacer lo mismo con jQuery. El bloque 0 viene hecho como modelo.
> 4. En `app.js`, nada de `querySelector`, `addEventListener` ni `classList`. En los manejadores de jQuery, `function` y `$(this)`.
> 5. Pon tu nombre en las dos páginas (navbar, título y pie) y ábrelas con Live Server.
> 6. Sustituye las imágenes de `capturas/` por las tuyas, **con el mismo nombre**.
> 7. Todo lo que va entre [corchetes] es un hueco: cámbialo por lo tuyo. Al terminar, borra este aviso.

En esta carpeta se encuentra la tarea 11, que consiste en convertir una aplicación realizada con JavaScript tradicional a jQuery. Se incluyen dos versiones del tablón de avisos para comparar su funcionamiento.

Para probarla, hay que abrir index.html y vanilla.html con Live Server y comprobar las distintas funcionalidades.


| Bloque | Qué hace | Líneas en JavaScript | Líneas en jQuery |
|---|---|---|---|
| 0 (modelo) | Pintar los avisos | [33] | [13] |
| 1 | Contador y «Marcar todo como leído» | [13] | [9] |
| 2 | Tamaño del texto y buscador | [22] | [12] |
| 3 | Panel y formulario | [27] | [26] |
| 4 | Preguntas frecuentes | [16] | [11] |
| 5 | Borrar con efecto | [15] | [10] |
| **Total** | | **[126]** | **[81]** |

El recuento incluye las líneas de código, incluidas las llaves, pero no las líneas vacías ni los comentarios.
## Capturas

### a) La página con jQuery

<img src="capturas/a-pagina.png" alt="El tablón con jQuery recién cargado" width="600">

La página muestra el tablón de avisos con el contador actualizado y todos los avisos cargados. Visualmente no hay diferencias importantes respecto a vanilla.html, ya que ambas versiones tienen la misma estructura y utilizan los mismos estilos de Bootstrap. La diferencia está en el código utilizado para conseguir el funcionamiento.

### b) jQuery en la consola

<img src="capturas/b-consola.png" alt="La consola con jQuery.fn.jquery, $('.aviso') y document.querySelectorAll('.aviso')" width="600">

La página utiliza jQuery 3.8.0, cargado desde el CDN oficial.

Al ejecutar las instrucciones en la consola se obtienen los siguientes resultados:

jQuery.fn.jquery: devuelve la versión de jQuery que está cargada, en este caso 3.8.0.

$(".aviso"): devuelve un objeto jQuery que contiene los 5 avisos seleccionados mediante su clase. Aparece como un objeto con una propiedad length: 5.

document.querySelectorAll(".aviso"): devuelve un NodeList con los mismos 5 elementos, en este caso los cinco artículos del tablón.

Ambos métodos seleccionan los mismos elementos, pero devuelven objetos diferentes. jQuery permite utilizar métodos propios como .addClass(), .text() o .fadeOut(), mientras que querySelectorAll() devuelve una colección de elementos del DOM.

### c) Ejercicio 2: eventos

<img src="capturas/c-eventos.png" alt="La lista con el texto grande y el buscador filtrando" width="600">

En esta captura se muestra el tamaño de texto grande (A+) activado y el buscador filtrando los avisos.

Para los tres botones de tamaño he utilizado un único on("click") con jQuery. En cambio, en la versión de JavaScript normal se utilizan tres registros de addEventListener, uno para cada botón.

Con jQuery puedo utilizar $(this) para identificar el botón pulsado y .siblings() para quitar la clase active a los demás botones.

### d) Ejercicio 3: el formulario

<img src="capturas/d-formulario.png" alt="El panel del nuevo aviso abierto, con el error en el título vacío" width="600">

En esta captura se muestra el panel del nuevo aviso abierto y el mensaje de error cuando se intenta publicar sin introducir un título.

La diferencia entre las dos páginas está en la forma de abrir y cerrar el panel. En JavaScript normal se utiliza classList.toggle("d-none"), que muestra u oculta el formulario directamente. En jQuery se utiliza .slideToggle(), que añade una animación deslizante al abrir y cerrar el panel.

También se comprueba que el título no esté vacío antes de publicar el aviso.

### e) Ejercicio 4: las preguntas frecuentes

<img src="capturas/e-faq.png" alt="Las preguntas frecuentes con una abierta" width="600">

En este ejercicio se utiliza un acordeón para mostrar las respuestas de las preguntas frecuentes.

El código sabe si una pregunta está abierta consultando su atributo aria-expanded mediante .attr(). Si su valor es "true", significa que está abierta; si es "false", está cerrada.

Al pulsar una pregunta se cierran las demás y, si la seleccionada estaba cerrada, se muestra su respuesta.

## Reflexión

Al realizar esta tarea he podido comprobar que jQuery permite escribir menos código para realizar muchas de las mismas operaciones que con JavaScript normal. Donde más se nota la 
diferencia es al seleccionar elementos, cambiar clases y gestionar eventos. También resulta muy cómodo utilizar métodos como .each(), .find() o .closest() para recorrer y localizar 
elementos. En el formulario apenas se ahorran líneas porque hay que realizar varias comprobaciones y crear un objeto con los datos. Una diferencia que me ha gustado es poder utilizar 
efectos como .slideToggle(), .slideUp() y .fadeOut() de una forma sencilla. En general, jQuery hace que algunas operaciones sean más rápidas y cómodas, aunque es importante conocer 
también JavaScript nativo.

## Fuentes

- [w3schools](https://www.w3schools.com/)
- [chatGPT](https://chatgpt.com/)

## Uso de IA

Se ha utilizado ChatGPT como herramienta de apoyo para comprender los métodos de jQuery, resolver dudas durante la realización de los ejercicios y revisar el código de la aplicación. 
Después se han comprobado las soluciones, se han corregido los errores y se ha probado el funcionamiento de la página en el navegador.
