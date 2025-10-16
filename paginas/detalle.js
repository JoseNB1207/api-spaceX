var esFavorito = false; 

function toggleFavorito(id, name) {
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    let existe = favoritos.some(f => f.name === name);

    if (existe) {
        favoritos = favoritos.filter(f => f.name !== name);
        esFavorito = false;
    } else {
        favoritos.push({ id, name });
        esFavorito = true;
    }

    localStorage.setItem("favoritos", JSON.stringify(favoritos));
    const boton = document.querySelector(`#corazon-${id}`);
    if (boton) boton.textContent = esFavorito ? "❤️" : "🤍";
}

async function Detalle(id) {
    const root = document.getElementById("root");
    root.innerHTML = "";
    const res = await fetch(`https://api.spacexdata.com/v4/launches/${id}`);
    const data = await res.json();

    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    esFavorito = favoritos.some(f => f.name === data.name);

    const detalle = `
    <section class="c-detalle">
        <img src="${data.links.patch.small || ''}" alt="${data.name}" height="120" width="auto">
        <p>${data.name}</p>
        <p>ID: ${data.id}</p>
        <p>Fecha: ${data.date_utc.split('T')[0]}</p>
        <p>Éxito: ${data.success ? '✅' : '❌'}</p>
        <p>Detalles: ${data.details || 'Sin detalles'}</p>
        <button onClick="toggleFavorito('${data.id}', '${data.name}')">
          <span id="corazon-${data.id}">${esFavorito ? '❤️' : '🤍'}</span> Favorito
        </button>
    </section>`;
    root.innerHTML = detalle;
}
