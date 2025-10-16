let lanzamientos = [];
let totalLanzamientos = 20;

// Conexión para obtener lanzamientos de SpaceX
async function conexionLista(filtro) {
  const res = await fetch(`https://api.spacexdata.com/v4/launches`);
  const data = await res.json();
  let lista = data.slice(0, totalLanzamientos); // limitamos la cantidad
  if (filtro === "success") {
    lista = lista.filter(l => l.success === true);
  } else if (filtro === "fail") {
    lista = lista.filter(l => l.success === false);
  }
  return lista;
}

// Cargar todos los lanzamientos al iniciar
async function General() {
  if (lanzamientos.length === 0) {
    lanzamientos = await conexionLista("All");
  }
  Home();
}

async function FiltroConexion(Elfiltro) {
  document.getElementById("la-lista").innerHTML = "";
  lanzamientos = await conexionLista(Elfiltro);
  const listaHTML = generarLista(lanzamientos);
  document.getElementById("la-lista").innerHTML = listaHTML;
}
