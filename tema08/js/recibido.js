/*
  Tarea 8 · DWEC · Francisco Fernández Ortega
  recibido.html: lee lo que ha llegado por GET y lo pinta en la tabla.
  En una web real esto lo haría el servidor; aquí lo hacemos en el navegador para verlo.
*/

console.log("recibido.js cargado");

// location.search es la parte de la URL desde el ?, por ejemplo "?nombre=Luc%C3%ADa&taller=html"
console.log("Ha llegado:", location.search);

// URLSearchParams la separa en pares nombre → valor y decodifica las tildes y los espacios.
// El modelo: un dato suelto, por su name
const parametros = new URLSearchParams(location.search);
console.log("nombre =", parametros.get("nombre"));

const consulta = document.querySelector("#consulta");

if (location.search === "") {
  consulta.textContent = "(nada)";
} else {
  consulta.textContent = location.search;
}

const datos = document.querySelector("#datos");


for (const [campo, valor] of parametros) {
  const fila = document.createElement("tr");

  const nombre = document.createElement("th");
  nombre.textContent = campo;

  const contenido = document.createElement("td");
  contenido.textContent = valor;

  fila.appendChild(nombre);
  fila.appendChild(contenido);

  datos.appendChild(fila);
}


if (parametros.size === 0) {
  const aviso = document.createElement("p");
  aviso.textContent = "No se han recibido datos.";
  document.querySelector(".card-body").appendChild(aviso);
}