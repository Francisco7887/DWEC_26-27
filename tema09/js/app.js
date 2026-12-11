/*
  Tarea 9 · DWEC · Francisco Fernández Ortega
  Laboratorio de eventos.

  Cómo usar esta plantilla:
  · El HTML ya está hecho. Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los eventos, con addEventListener. El atributo onclick y la propiedad .onclick solo salen
    en el ejercicio 1, para compararlos.
  · Flechas en los callbacks; declaración, function nombre() { ... }, para las funciones con nombre.
    Dentro de una flecha, this NO es el elemento: usa e.target o e.currentTarget.
  · Los resultados se pintan en la página con createElement, textContent, classList y append.
    Nada de alert().
  · Cada ejercicio deja también su rastro en la consola con console.log().
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
  · El ejercicio 6 (cookies) solo funciona con Live Server, no abriendo el archivo con doble clic.
*/

console.log("app.js cargado");


// ============================================================
// Ejercicio 1 · Tres formas de enganchar un evento
// ============================================================

const registro1 = document.querySelector("#registro1");

// Ya está hecha: escribe una línea en el registro del ejercicio 1
function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

// Forma 1: el atributo onclick del HTML llama a esta función. Ya está hecha: es el modelo
function formaAtributo() {
  anotar1("atributo onclick", "mezcla HTML y JavaScript; solo se ve en código antiguo");
}


const btnPropiedad = document.querySelector("#btnPropiedad");

btnPropiedad.onclick = () => {
  anotar1("Propiedad onclick", "primer manejador");
}
btnPropiedad.onclick = () => {
  anotar1("Propiedad onclick", "segundo manejador");
}
//sale 1 linea, el segundo manejador porque con el onclick se "come" el primero.


const btnListener = document.querySelector("#btnListener");

btnListener.addEventListener("click", () => {
  anotar1 ("addEventListener", "primer manejador");
});

btnListener.addEventListener("click", () => {
  anotar1 ("addEventListener", "segundo manejador");
});
//aqui salen 2 lineas porque con el addEventListener se ejecutan las 2.

const btnUnaVez = document.querySelector("#btnUnaVez");

function activarBotonUnaVez(){
  btnUnaVez.addEventListener("click", (e) => {
    anotar1("addEventListener once", "este botón solo funciona una vez");
    e.currentTarget.textContent = "Ya no responde";

    console.log("e.target:", e.target);
    console.log("e.currentTarget:", e.currentTarget);
  }, { once: true });
}
activarBotonUnaVez();

// Ya está hecha: vacía el registro (también la usa el atajo del ejercicio 2)
function limpiarRegistro1() {
  registro1.textContent = "";
}

document.querySelector("#limpiar1").addEventListener("click", () => {
  limpiarRegistro1();

  btnUnaVez.textContent = "Solo una vez";

  activarBotonUnaVez();

  console.log("Botón de una vez reactivado")
});

document.querySelector("#limpiar1").addEventListener("click", () => {
  limpiarRegistro1();
});
//he creado una funcion para que se pueda usar el btnUnaVez de nuevo despues de limpiar el registro

// ============================================================
// Ejercicio 2 · Teclado
// ============================================================

const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");

// Ya está hecha: enciende (verde) o apaga la etiqueta de una tecla modificadora
function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key;
  codigo.textContent = e.code;

  marcar(document.querySelector("#mayus"), e.shiftKey);
  marcar(document.querySelector("#ctrl"), e.ctrlKey);
  marcar(document.querySelector("#alt"), e.altKey);

  console.log("e.key:", e.key);
  console.log("e.code:", e.code);
});

const soloCifras = document.querySelector("#soloCifras");
const aviso2 = document.querySelector("#aviso2");

soloCifras.addEventListener("keydown", (e) => {
  if (e.key.length === 1 && !/[0-9]/.test(e.key) && !e.ctrlKey) {
    e.preventDefault();

    aviso2.textContent = `"${e.key}" no es una cifra: no se escribe.`;

    console.log("Ejercicio 2:", e.key, "no es una cifra");
  } else {
    aviso2.textContent = "";
  }
});


document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    limpiarRegistro1();

    registro3.textContent = "";

    teclas.value = "";
    tecla.textContent = "–";
    codigo.textContent = "–";

    marcar(document.querySelector("#mayus"), false);
    marcar(document.querySelector("#ctrl"), false);
    marcar(document.querySelector("#alt"), false);

    console.log("Ejercicio 2: registros limpiados con Escape");
  }
});

// ============================================================
// Ejercicio 3 · Captura y burbujeo
// ============================================================

const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

// Ya está hecha: escribe en #registro3 la fase y la caja que está escuchando (e.currentTarget).
// El MISMO objeto event viaja por las tres cajas: si llega otro, es un clic nuevo y la lista empieza de cero.
function anotar3(e, fase) {
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(`Ejercicio 3 · ${li.textContent}`);
}

const cajas = document.querySelectorAll("#exterior, #medio, #interior");

cajas.forEach((caja) => {

  caja.addEventListener("click", (e) => {
    if (verCaptura.checked) {
      anotar3(e, "captura");
    }
  }, true);

  caja.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");

    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      e.stopPropagation();

      registro3.lastElementChild.append(" → stopPropagation()");
    }
  });

});


// ============================================================
// Ejercicio 4 · Delegación: un solo manejador para toda la lista
// ============================================================

const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

// Ya está hecha: cuenta las ideas tachadas y escribe «1 de 3» en #totalIdeas
function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent = `${hechas} de ${ideas.children.length}`;
}

function crearIdea(texto) {
  const li = document.createElement("li");

  li.classList.add(
    "list-group-item",
    "d-flex",
    "align-item-center",
    "gap-2"
  );

  const span = document.createElement("span");
  span.classList.add("flex-grow-1");
  span.textContent = texto;

  const boton = document.createElement("button");
  boton.type = "button";
  boton.classList.add("btn-close");
  boton.setAttribute("aria-label", "Borrar");

  li.append(span, boton);

  ideas.append(li);

  console.log("Ejercicio 4: idea añadida: ", texto);
}

document.querySelector("#formIdea").addEventListener("submit", (e) =>{
  e.preventDefault();

  if (idea.value.trim() === ""){
    idea.classList.add("is-invalid");

    console.log ("Ejercicio 4: no se puede añadir una idea vacía");
    return;
  }
  idea.classList.remove("is-invalid");

  crearIdea(idea.value.trim());

  e.target.reset();

  actualizarTotal();
});

//quitar error
idea.addEventListener("input", () => {
  idea.classList.remove("is-invalid");
});

ideas.addEventListener("click", (e) => {
  const li = e.target.closest("li");

  if (li === null){
    return;
  }

  if (e.target.classList.contains("btn-close")){
    li.remove();

    console.log("Ejercicio 4: idea eliminada");
  } else {
    li.classList.toggle("text-decoration-line-through");
    li.classList.toggle("text-body-secondary");

    console.log("Ejercicio 4: estado de la idea cambiada");
  }
  actualizarTotal();
})
actualizarTotal();


// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

// ^ y $: la expresión tiene que cubrir el texto entero, no solo un trozo
const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,  // ya está hecha: es el modelo

  //expresiones regulares creadas con chatGPT
  cp: /^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,

  telefono: /^[6789][0-9]{8}$/,

  matricula: /^[0-9]{4}\s?[BCDFGHJKLMNPRSTVWXYZ]{3}$/i,

  correo: /^[^\s@]+@[^\s@]+\.[A-Z]{2,}$/i
};

document.querySelector("#comprobador").addEventListener("input", (e) => {

  const campo = e.target;
  const expresion = REGLAS[campo.id];

  if (!expresion){
    return;
  }

  document.querySelector("#patron").textContent = String(expresion);

  if (campo.value.trim() === ""){
    campo.classList.remove("is-valid");
    campo.classList.remove("is-invalid");

    return;
  }

  const correcto = expresion.test(campo.value.trim());

  campo.classList.toggle("is-valid", correcto);
  campo.classList.toggle("is-invalid", !correcto);

  console.log("Ejercicio 5: ", campo.id, campo.value, correcto ? "Correcto" : "Incorrecto");
});

document.querySelector("#ocultar").addEventListener("click", ()=>{
const texto = document.querySelector("#texto5").value;
const expresion = /[6789][0-9]{8}/g;

const telefonos = texto.match(expresion);

const total = telefonos ? telefonos.length : 0;

const resultado = texto.replace(expresion, "*********");

document.querySelector("#resultado5").textContent = resultado;

document.querySelector("#aviso5").textContent = `Telefonos ocultados: ${total}.`;

console.log("Ejercicio 5: Telefonos ocultados: ", total);
});

// ============================================================
// Ejercicio 6 · Preferencias en cookies
// ============================================================

const TREINTA_DIAS = 60 * 60 * 24 * 30;                      // max-age va en segundos
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

// Ya está hecha: crea o cambia UNA cookie (las demás siguen ahí). Es el modelo para escribirlas
function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

function leerCookie(nombre) {
  const prefijo = `${nombre}=`;

  const cookie = document.cookie.split("; ").find((trozo) => trozo.startsWith(prefijo));

  if (!cookie){
    return null;
  }

  return decodeURIComponent(cookie.substring(prefijo.length));
}

function borrarCookie(nombre) {
  document.cookie = `${nombre}=; max-age=0; path=/; SameSite=Lax`;
}

// Ya está hecha: pone toda la página en tema claro u oscuro (el atributo data-bs-theme de Bootstrap)
function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

function mostrarPreferencias() {
  const nombre = leerCookie("nombre");
  const tema = leerCookie("tema") || "claro";

  aplicarTema(tema);

  document.querySelector("#temaClaro").cheked = tema === "claro";
  document.querySelector("#temaOscuro").cheked = tema === "oscuro";

  nombre6.value = nombre || "";

  if (nombre){
    document.querySelector("#saludo").textContent = `Hola, ${nombre}. Tu tema es el ${tema}.`;
  } else {
    document.querySelector("#saludo").textContent = "No hay preferencias guardadas.";
  }

  document.querySelector("#verCookies").textContent = document.cookie || "(vacío)";

  console.log("Ejercicio 6: preferencias mostradas");
}

// TODO: submit de #formPrefs: cancela el envío. Si #nombre6 está vacío (trim), "is-invalid" y no sigas.
//       Si no, guarda las cookies "nombre" y "tema" (el valor del radio marcado: [name='tema']:checked)
//       y llama a mostrarPreferencias().
formPrefs.addEventListener("submit", (e) => {
  e.preventDefault();

  if (nombre6.value.trim() === ""){
    nombre6.classList.add("is-invalid");

    console.log("Ejercicio 6: debes escribir tu nombre");

    return;
  }

  nombre6.classList.remove("is-invalid");

  guardarCookie("nombre", nombre6.value.trim());

  const tema = document.querySelector("[name='tema']:checked").value;

  guardarCookie("tema", tema);

  mostrarPreferencias();

  console.log("Ejercicio 6: preferencias guardadas");
});

// TODO: clic en #borrarPrefs: borra las dos cookies, vacía el formulario con reset() y llama a mostrarPreferencias().
document.querySelector("#borrarPrefs").addEventListener("click", () => {
  borrarCookie("nombre");
  borrarCookie("tema");

  formPrefs.reset();

  nombre6.classList.remove("is-invalid");

  mostrarPreferencias();

  console.log("Ejercicio 6: cookies borradas");
})
// Al cargar la página: lo que haya guardado de la otra vez
mostrarPreferencias();
