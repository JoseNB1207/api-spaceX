function buscadorfuncion(sza) {
    if (sza.length >= 3) {
        const filtrados = lanzamientos.filter(item =>
            item.name.toLowerCase().includes(sza.toLowerCase())
        );
        let listaHTML = generarLista(filtrados);
        document.getElementById("la-lista").innerHTML = listaHTML;
    } else {
        let listaHTML = generarLista(lanzamientos);
        document.getElementById("la-lista").innerHTML = listaHTML;
    }
}

function generarLista(arrayItems, isFavoritos = false) {
    let listaHTML = "";
    for (let i = 0; i < arrayItems.length; i++) {
        const item = arrayItems[i];
        const id = isFavoritos ? item.id : item.id;
        listaHTML += `
        <div class="c-lista-item" onclick="Detalle('${id}')">
            <p>#${i + 1}</p>
            <img src="${item.links?.patch?.small || ''}" width="auto" height="60" loading="lazy" alt="${item.name}">
            <p>${item.name}</p>
        </div>`;
    }
    return listaHTML;
}

function Home() {
    const root = document.getElementById("root");
    root.innerHTML = "";

    const buscador = document.createElement("input");
    buscador.classList.add("c-buscador");
    buscador.type = "text";
    buscador.placeholder = "Buscar Lanzamiento...";
    buscador.addEventListener("input", () => {
        buscadorfuncion(buscador.value);
    });

    const contenedorFiltro = document.createElement("div");
    contenedorFiltro.classList.add("tipos-container");

    const filtros = [
        { texto: "Todos", valor: "All" },
        { texto: "Exitosos", valor: "success" },
        { texto: "Fallidos", valor: "fail" }
    ];

    for (let i = 0; i < filtros.length; i++) {
        const btn = document.createElement("button");
        btn.textContent = filtros[i].texto;
        btn.addEventListener("click", () => {
            FiltroConexion(filtros[i].valor);
        });
        contenedorFiltro.appendChild(btn);
    }

    const listaHTML = generarLista(lanzamientos);
    const contenedorLista = document.createElement("div");
    contenedorLista.classList.add("c-contenedor-lista");
    contenedorLista.id = "la-lista";
    contenedorLista.innerHTML = listaHTML;

    root.appendChild(buscador);
    root.appendChild(contenedorFiltro);
    root.appendChild(contenedorLista);
}
