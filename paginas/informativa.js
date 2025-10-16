async function Informativa() {
  const root = document.getElementById("root");
  root.innerHTML = "";

  // Contenedor principal
  const contenedor = document.createElement("section");
  contenedor.classList.add("c-informativa");

  // Título
  const titulo = document.createElement("h2");
  titulo.textContent = "Información de SpaceX";

  // Cargando datos desde la API
  const res = await fetch("https://api.spacexdata.com/v4/company");
  const data = await res.json();

  // Imagen de portada (logo SpaceX)
  const logo = document.createElement("img");
  logo.src = data.links.elon_twitter
    ? "https://upload.wikimedia.org/wikipedia/commons/d/de/SpaceX-Logo.svg"
    : "";
  logo.alt = "Logo SpaceX";
  logo.classList.add("c-informativa-logo");

  // Información
  const info = document.createElement("div");
  info.classList.add("c-informativa-info");
  info.innerHTML = `
    <p><strong>Nombre:</strong> ${data.name}</p>
    <p><strong>Fundador:</strong> ${data.founder}</p>
    <p><strong>Año de fundación:</strong> ${data.founded}</p>
    <p><strong>Empleados:</strong> ${data.employees}</p>
    <p><strong>Lanzamientos:</strong> ${data.launch_sites}</p>
    <p><strong>CEO:</strong> ${data.ceo}</p>
    <p><strong>Dirección:</strong> ${data.headquarters.address}, ${data.headquarters.city}, ${data.headquarters.state}</p>
    <p><strong>Más info:</strong> <a href="${data.links.website}" target="_blank">Visitar Web Oficial</a></p>
  `;

  contenedor.appendChild(logo);
  contenedor.appendChild(titulo);
  contenedor.appendChild(info);

  root.appendChild(contenedor);
}
