var misNumeros = JSON.parse(localStorage.getItem("misNumeros")) || [];

function Aleatorios() {
    document.getElementById("nuevos").innerHTML = "";
    let itemsAleatorios = "";
    for (let i = 0; i < 4; i++) {
        let num = Math.floor(Math.random() * lanzamientos.length);
        const item = lanzamientos[num];

        itemsAleatorios += `
            <div class="c-lista-item c-un_aleatorio">
                <p>${item.name}</p>
                <img src="${item.links.patch.small || ''}" alt="${item.name}" width="60" height="60">
                <p>${item.date_utc.split('T')[0]}</p>
            </div>`;

        misNumeros = JSON.parse(localStorage.getItem("misNumeros")) || [];
        let existe = misNumeros.includes(item.id);

        if (!existe) {
            misNumeros.push(item.id);
            localStorage.setItem("misNumeros", JSON.stringify(misNumeros));
            document.getElementById("c-unitem-" + item.id).innerHTML = `
            <div onclick="Detalle('${item.id}')">
                <img src="${item.links.patch.small || ''}" width="auto" height="45" loading="lazy" alt="${item.name}">
                <p>${item.name}</p>
            </div>`
            document.getElementById("c-unitem-" + item.id).classList.add("c-mios-item")
        }
    }
    document.getElementById("nuevos").innerHTML += itemsAleatorios;
    document.getElementById("contador").innerHTML = `${misNumeros.length} / ${totalLanzamientos}`;
}

function Capturados() {
    document.getElementById("root").innerHTML = "";

    const capturaAleatorea = document.createElement("section");
    capturaAleatorea.classList.add("c-lista");
    capturaAleatorea.id = "nuevos";

    const boton = document.createElement("button");
    boton.textContent = "4 nuevos";
    boton.addEventListener("click", () => {
        Aleatorios();
    });

    const seccioncapturados = document.createElement("section");
    seccioncapturados.classList.add("c-lista");

    let misItems = "";
    for (let i = 0; i < lanzamientos.length; i++) {
        const item = lanzamientos[i];
        if (misNumeros.includes(item.id)) {
            misItems += `
            <div class="c-unitem c-mios-item" onclick="Detalle('${item.id}')">
                <img src="${item.links.patch.small || ''}" width="auto" height="45" loading="lazy" alt="${item.name}">
                <p>${item.name}</p>
            </div>`;
        } else {
            misItems += `
            <div class="c-unitem" id="c-unitem-${item.id}">
                <p>${item.name}</p>
            </div>`;
        }
    }
    seccioncapturados.innerHTML = misItems;

    let contador = document.createElement("p");
    contador.textContent = `${misNumeros.length} / ${totalLanzamientos}`;
    contador.id = "contador";

    document.getElementById("root").appendChild(contador);
    document.getElementById("root").appendChild(boton);
    document.getElementById("root").appendChild(capturaAleatorea);
    document.getElementById("root").appendChild(seccioncapturados);
}
