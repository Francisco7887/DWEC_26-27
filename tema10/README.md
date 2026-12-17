# Tarea 10 · Cafetería con patrones

**Autor:** Francisco Fernández Ortega · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

> **Plantilla de la tarea 10.** Cómo usarla:
>
> 1. Copia esta carpeta en tu repositorio de DWEC y cámbiale el nombre a `tema10`.
> 2. Casi todo viene hecho. Tu trabajo está donde pone `TODO`: en `index.html` y en los cuatro archivos de `js/`.
> 3. Ábrela siempre con Live Server: con doble clic (`file://`) el navegador no carga los módulos.
> 4. Sustituye las imágenes de `capturas/` por las tuyas, **con el mismo nombre**.
> 5. Todo lo que va entre [corchetes] es un hueco: cámbialo por lo tuyo. Al terminar, borra este aviso.

En esta carpeta se encuentra el proyecto de una cafetería desarrollado con HTML, CSS, Bootstrap y JavaScript mediante módulos ES. La aplicación permite crear pedidos de bebidas, añadir extras, eliminar productos y calcular automáticamente el precio total.

Para probarla, hay que abrir el archivo index.html utilizando Live Server desde Visual Studio Code.

## Capturas

### a) Ejercicio 1: los módulos

<img src="capturas/a-modulos.png" alt="La cafetería con mi nombre y la consola con el error de crearBebida" width="600">

En este ejercicio se ha cambiado el script de HTML para utilizar type="module" y se han realizado las importaciones y exportaciones necesarias entre los archivos JavaScript.

Al ejecutar crearBebida("cafe") sin importar la función desde bebidas.js, aparece un error porque JavaScript no reconoce la función en el ámbito de app.js. Aunque la función existe en otro archivo, es necesario importarla para poder utilizarla.

### b) Ejercicio 2: mi bebida y mi extra

<img src="capturas/b-especial.png" alt="La carta con mi bebida especial y mi extra, y un pedido con ellas" width="600">

He añadido a la carta una bebida especial llamada Especial Francisco, con un precio de 2,00 €.

El precio se calcula sumando 1 € más 0,10 € por cada letra de mi nombre. Como Francisco tiene 9 letras, el resultado es 1,90 € pero la he redondeado a 2,00€.

También he añadido el extra de caramelo, con un suplemento de 0,30 €.

Por tanto, la bebida especial con caramelo cuesta 2,30 €.

Para implementar estas opciones he utilizado el patrón Factoría para crear la bebida y el patrón Decorador para añadir extras y modificar su precio.

### c) Ejercicio 3: el pedido avisa

<img src="capturas/c-firma.png" alt="El pedido después de quitar una bebida, con mi firma y el registro" width="600">

En este ejercicio he completado el patrón Observador.

Cuando se elimina una bebida del pedido, los cuatro observadores reciben una notificación:

pintarPedido: actualiza la lista de bebidas y el precio total.

pintarContador: actualiza el número de bebidas del pedido.

anotar: añade un aviso al registro con la hora de actualización.

firmar: actualiza la firma con mi nombre y el número de bebidas restantes.

También se ha utilizado el patrón Singleton para garantizar que toda la aplicación trabaje con una única instancia del pedido.

## Uso de IA

He utilizado ChatGPT como herramienta de apoyo para realizar la tarea. Me ha ayudado a comprender los patrones de diseño utilizados, completar los módulos JavaScript, añadir la bebida especial y el extra de caramelo, y revisar los errores que aparecieron durante las pruebas.

Después de recibir las indicaciones, he incorporado los cambios a mi código, revisando los archivos y comprobando el funcionamiento de la aplicación.
