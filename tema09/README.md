# Tarea 9 · Laboratorio de eventos

**Autor:** Francisco Fernández Ortega · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

> **Plantilla de la tarea 9.** Cómo usarla:
>
> 1. Copia esta carpeta en tu repositorio de DWEC y cámbiale el nombre a `tema09`.
> 2. `index.html` ya está maquetado: una card por ejercicio. No cambies los `id` ni el `onclick` del primer botón.
> 3. `js/app.js` trae hechas las funciones que pintan (`anotar1()`, `anotar3()`, `actualizarTotal()`…), `guardarCookie()` y la expresión del DNI como modelo. El resto, con `TODO`.
> 4. Los eventos, con `addEventListener`. Flechas en los callbacks y, dentro de ellos, `e.target` o `e.currentTarget` en vez de `this`. Nada de `alert()`.
> 5. Ábrela siempre con Live Server: con doble clic (`file://`) las cookies del ejercicio 6 no se guardan.
> 6. Sustituye las imágenes de `capturas/` por las tuyas, **con el mismo nombre**.
> 7. Todo lo que va entre [corchetes] es un hueco: cámbialo por lo tuyo. Al terminar, borra este aviso.

En esta carpeta se encuentra la Tarea 9 de DWEC, un laboratorio práctico sobre el manejo de eventos en JavaScript. Incluye seis ejercicios para trabajar con eventos, teclado, propagación, delegación, expresiones regulares y cookies.

Para visualizar la página, abre la carpeta tema09 en Visual Studio Code y pulsa Go Live para iniciar Live Server. Se recomienda mantener abierta la consola del navegador (F12) para comprobar los mensajes generados por JavaScript.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Al cargar la página se muestra mi nombre en la barra de navegación y las seis tarjetas correspondientes a los ejercicios. En el ejercicio 6 aparece el mensaje de que todavía no hay preferencias guardadas, ya que aún no se han creado las cookies.

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

En el ejercicio 1 se comparan tres formas de gestionar eventos. Con la propiedad .onclick solo se ejecuta el último manejador asignado, porque sustituye al anterior. En cambio, addEventListener() permite añadir varios manejadores al mismo evento, por lo que se ejecutan los dos.

En el ejercicio 2 se trabaja con los eventos del teclado. e.key devuelve el carácter o la tecla pulsada, mientras que e.code identifica la posición física de la tecla en el teclado.

También se utiliza preventDefault() para evitar que se escriban caracteres que no sean cifras en el campo correspondiente.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

En el ejercicio 3 se comprueba la propagación de eventos mediante las fases de captura y burbujeo. Al pulsar en el elemento interior, primero se ejecutan los manejadores de captura desde el elemento exterior hasta el interior. Después, durante el burbujeo, el evento vuelve desde el interior hacia el exterior.

event.target identifica el elemento donde se produjo originalmente el evento, mientras que event.currentTarget identifica el elemento cuyo manejador se está ejecutando.

En el ejercicio 4 se utiliza la delegación de eventos. En lugar de añadir un manejador a cada idea, se añade uno solo al elemento padre (#ideas). Así, las ideas nuevas también responden a los clics sin necesidad de asignarles eventos individualmente.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

En este ejercicio se utilizan expresiones regulares para comprobar diferentes formatos: DNI, código postal, teléfono, matrícula y correo electrónico.

Los campos incorrectos se marcan como inválidos cuando no cumplen el patrón establecido. Por ejemplo, un DNI con menos de ocho cifras o sin una letra final no es válido, y un teléfono que no tenga nueve cifras o no empiece por 6, 7, 8 o 9 tampoco cumple el formato.

Los símbolos ^ y $ indican el principio y el final del texto, respectivamente. De esta forma, se comprueba que toda la cadena cumple el patrón y no solamente una parte.

Por último, se utiliza replace() para ocultar los números de teléfono de un texto. La bandera g permite sustituir todas las coincidencias; si se elimina, solo se sustituye la primera.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

En este ejercicio se guardan las preferencias del usuario mediante cookies: su nombre y el tema visual seleccionado.

La propiedad document.cookie permite consultar las cookies disponibles. Cada cookie se guarda con varios atributos:

max-age: establece cuánto tiempo permanece guardada. En este ejercicio, 30 días.

path=/: permite que la cookie esté disponible en toda la página.

SameSite=Lax: limita el envío de la cookie en determinados contextos entre sitios.

Para borrar una cookie se vuelve a escribir con el mismo nombre y ruta, pero estableciendo max-age=0. Al recargar la página, las preferencias se recuperan y se aplican automáticamente.

## Reflexión

El burbujeo permite que un evento se propague desde el elemento donde se produce hacia sus elementos padres. Gracias a esto podemos utilizar la delegación de eventos y gestionar los clics desde un único elemento contenedor. Esto resulta especialmente útil cuando añadimos elementos nuevos dinámicamente, porque no tenemos que asignarles un manejador individualmente. Las expresiones regulares permiten comprobar formatos en el navegador, pero no garantizan que los datos sean correctos o seguros, por lo que también deben validarse en el servidor. Las cookies son útiles para guardar preferencias como el tema visual o el nombre del usuario. Sin embargo, nunca guardaría contraseñas, datos bancarios ni información personal sensible en ellas.

## Fuentes

- [w3schools](https://www.w3schools.com/)
- [chatGPT](https://chatgpt.com/)

## Uso de IA

Se ha utilizado ChatGPT como herramienta de apoyo para resolver dudas, expresiones regulares, revisar y corregir partes del código JavaScript y ayudar a comprender los conceptos trabajados en los ejercicios. Después de recibir las respuestas, he revisado y adaptado el código a la plantilla de la tarea y he realizado pruebas para comprobar su funcionamiento.
