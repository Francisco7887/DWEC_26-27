/*
  Tarea 8 · DWEC · [Tu nombre y apellidos]
  Formulario de inscripción.

  Cómo usar esta plantilla:
  · Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los ejercicios 1 a 3 son HTML: el formulario se valida y se envía solo, sin JavaScript.
  · Desde el ejercicio 4, la validación la haces tú: añade novalidate al <form>.
  · Los errores se escriben debajo de cada campo con mostrarError(); nada de alert().
  · Como en el tema 7: flechas en los callbacks. Dentro de ellos, this NO es el formulario:
    usa e.target o la constante form.
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");


// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

// Ya está hecha: es el modelo
function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

function quitarError(campo) {
  campo.classList.remove("is-invalid");

  if (campo.type === "radio") {
    const radios = form.querySelectorAll(`[name="${campo.name}"]`);

    radios.forEach((radio) => {
      radio.classList.remove("is-invalid");
    });
  }

  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = "";
  aviso.classList.remove("d-block");
}


// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo electrónico.",
  email2: "Repite tu correo electrónico.",
  nacimiento: "Introduce tu fecha de nacimiento.",
  modalidad: "Selecciona una modalidad.",
  taller: "Selecciona un taller.",
  condiciones: "Debes aceptar las condiciones."
};

function mensajeDe(campo) {
  if (campo.validity.customError) {
    return campo.validationMessage;
  }

  if (campo.validity.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id];
  }

  if (campo.validity.typeMismatch) {
    return "Introduce una dirección de correo electrónico válida.";
  }

  if (campo.validity.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }

  if (campo.validity.patternMismatch ||
      campo.validity.rangeUnderflow ||
      campo.validity.rangeOverflow) {
    return campo.title;
  }

  return "El valor introducido no es válido.";
}


// ============================================================
// Ejercicio 4 · La validación al enviar
// Hasta que llegues a este ejercicio, deja la función vacía: el formulario se enviará solo
// ============================================================

form.addEventListener("submit", (e) => {
  e.preventDefault();

  comprobarCorreos();

  const campos = e.target.querySelectorAll("input, select, textarea");
  let primerError = null;

  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));

      if (primerError === null) {
        primerError = campo;
      }
    }
  });

  if (primerError !== null) {
    primerError.focus();
    return;
  }

  e.target.submit();
});


// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================


const comentarios = document.querySelector("#comentarios");
const contador = document.querySelector("#contador");

comentarios.addEventListener("input", () => {
  contador.textContent = comentarios.value.length;
});

// Mostrar el nivel de JavaScript
const nivel = document.querySelector("#nivel");
const valorNivel = document.querySelector("#valorNivel");

nivel.addEventListener("input", () => {
  valorNivel.textContent = nivel.value;
});

function comprobarCorreos() {
  const email = document.querySelector("#email");
  const email2 = document.querySelector("#email2");

  if (email2.value !== "" && email2.value !== email.value) {
    email2.setCustomValidity("Los dos correos no coinciden.");
  } else {
    email2.setCustomValidity("");
  }
}

document.querySelector("#email").addEventListener("input", comprobarCorreos);
document.querySelector("#email2").addEventListener("input", comprobarCorreos);

const campos = form.querySelectorAll("input, select, textarea");

campos.forEach((campo) => {
  campo.addEventListener("input", () => {
    if (campo.checkValidity()) {
      quitarError(campo);
    }
  });
});

form.addEventListener("reset", () => {
  const campos = form.querySelectorAll("input, select, textarea");

  campos.forEach((campo) => {
    campo.setCustomValidity("");
    quitarError(campo);
  });

  contador.textContent = "0";
  valorNivel.textContent = "5";
});


// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================

// TODO: con el evento "click" de #verResumen:
//       · const datos = new FormData(form);
//       · recórrelo con for (const [campo, valor] of datos) y pinta un <li class="list-group-item"> por par
//         en #resumen (createElement y textContent; si el valor está vacío, «(vacío)»);
//       · escribe en #avisoResumen cuántos datos hay y por qué falta «Repite el correo».
const botonResumen = document.querySelector("#verResumen");
const listaResumen = document.querySelector("#resumen");
const avisoResumen = document.querySelector("#avisoResumen");

botonResumen.addEventListener("click", () => {
  const datos = new FormData(form);

  listaResumen.textContent = "";

  for (const [campo, valor] of datos) {
    const elemento = document.createElement("li");
    elemento.classList.add("list-group-item");

    elemento.textContent = campo + ": " + (valor === "" ? "(vacío)" : valor);

    listaResumen.appendChild(elemento);
  }

  avisoResumen.textContent = datos.size +
    " datos recogidos. Repite el correo no aparece porque no tiene atributo name.";
});
