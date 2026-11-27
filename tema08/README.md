# Tarea 8 · Formulario de inscripción

**Autor:** Francisco Fernández Ortega · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

En esta carpeta se encuentra mi práctica de la Tarea 8, en la que he creado un formulario de inscripción para las Jornadas de Desarrollo Web 2026 utilizando HTML, Bootstrap y JavaScript.

Para visualizar la página hay que abrir index.html con Visual Studio Code y utilizar Live Server (Go Live). El formulario permite introducir datos personales, elegir una modalidad y un taller, indicar el nivel de JavaScript y añadir comentarios.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="El formulario vacío con mi nombre en la navbar" width="600">

Se muestra el formulario completo con mi nombre, los apartados «Tus datos» y «Tu inscripción» y la tarjeta del resumen antes de enviar.

### b) Ejercicio 2: el mensaje del navegador

<img src="capturas/b-ej2-navegador.png" alt="El mensaje del navegador sobre un campo" width="600">

Al intentar enviar el formulario con algún campo obligatorio vacío, el navegador muestra un mensaje indicando que falta completar ese campo. También he comprobado qué ocurre al quitar el atributo required desde las herramientas de desarrollo. Esto demuestra que es necesario validar también los datos en el servidor.

### c) Ejercicio 3: lo que llega por GET

<img src="capturas/c-ej3-recibido.png" alt="recibido.html con los datos en la URL y en una tabla" width="600">

En esta página se muestran los datos enviados mediante GET, tanto en la dirección URL como en una tabla. El campo «Repite el correo» no aparece porque no tiene atributo name. No se deben enviar contraseñas mediante GET porque quedarían visibles en la dirección URL.

### d) Ejercicio 4: los errores, junto a cada campo

![Los errores debajo de cada campo](capturas/d-ej4-errores.png)

Se muestran los errores de validación debajo de los campos correspondientes. Los mensajes se generan con JavaScript dependiendo del tipo de error y se utilizan las clases de Bootstrap para señalar los campos incorrectos.

### e) Ejercicios 5 y 6: eventos y resumen

<img src="capturas/e-ej5-ej6.png" alt="El contador, el nivel, los correos que no coinciden y el resumen" width="600">

Se puede observar el funcionamiento del contador de comentarios, el nivel de JavaScript, la comprobación de los dos correos y el resumen de los datos mediante FormData.

## Reflexión

Con JavaScript puedo personalizar los mensajes de error y mostrarlos debajo de cada campo. También puedo comprobar que los dos correos coincidan y actualizar algunos datos automáticamente mientras escribo. La validación del navegador no es suficiente porque se puede modificar desde las herramientas de desarrollo. Por eso también es necesario validar los datos en el servidor. Si utilizamos una función flecha en el evento submit, this no hace referencia al formulario, sino al contexto exterior. Por eso utilizamos e.target para acceder al formulario.

## Fuentes

- [chatGPT](https://chatgpt.com/)
- [w3schools](https://www.w3schools.com/)

## Uso de IA

He utilizado ChatGPT como herramienta de apoyo para entender el enunciado, resolver dudas sobre HTML y JavaScript y corregir errores durante el desarrollo de la práctica. He ido incorporando los cambios paso a paso en Visual Studio Code y comprobando el funcionamiento del formulario.
