async function fetchdata() {
    const name = document.getElementById("pokemonName").value.toLowerCase();

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        const data = await response.json();

        // Mostrar datos
        document.getElementById("pokemonSprite").src = data.sprites.other["official-artwork"].front_default;
        document.getElementById("pokemonNameHeading").textContent = data.name.toUpperCase();
        document.getElementById("pokemonId").textContent = `ID: ${data.id}`;
        document.getElementById("pokemonType").textContent = `Type: ${data.types.map(type => type.type.name).join(", ")}`;
        document.getElementById("pokemonHeight").textContent = `Height: ${data.height / 10} m`;
        document.getElementById("pokemonWeight").textContent = `Weight: ${data.weight / 10} kg`;

        verificarFav(data.name.toUpperCase());

    } catch (error) {
        alert("Pokémon no encontrado. Intenta con otro nombre.");
    }
}

function limpiarPantalla() {
    document.getElementById("pokemonName").value = "";
    document.getElementById("pokemonNameHeading").textContent = "Pokemon Name";
    document.getElementById("pokemonId").textContent = "";
    document.getElementById("pokemonType").textContent = "";
    document.getElementById("pokemonHeight").textContent = "";
    document.getElementById("pokemonWeight").textContent = "";
    document.getElementById("pokemonSprite").src = "";
    document.getElementById("favBtn").classList.remove("card__fav-button--active");
}

function guardarFavorito() {
    const nombre = document.getElementById("pokemonNameHeading").textContent;
    const imagen = document.getElementById("pokemonSprite").src;

    // Evita guardar cuando no hay un Pokémon válido
    if (nombre === "Pokemon Name" || !imagen) {
        alert("Primero busca un Pokémon válido");
        return;
    }

    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    const yaExiste = favoritos.some(p => p.nombre === nombre);

    if (yaExiste) {
        alert(`${nombre} ya está en tus favoritos`);
        return;
    }

    favoritos.push({ nombre, imagen });
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
    document.getElementById("favBtn").classList.add("card__fav-button--active");
    alert(`${nombre} agregado a favoritos`);
}

function verificarFav(nombre) {
    const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    const existe = favoritos.some(p => p.nombre === nombre);
    const btn = document.getElementById("favBtn");

    if (existe) {
        btn.classList.add("card__fav-button--active");
    } else {
        btn.classList.remove("card__fav-button--active");
    }
}

function mostrarFavs() {
    const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    const modal = document.createElement("div");
    modal.className = "favs-modal";

    const cerrar = document.createElement("button");
    cerrar.textContent = "Cerrar";
    cerrar.className = "favs-small-btn";
    cerrar.onclick = () => modal.remove();

    const vaciar = document.createElement("button");
    vaciar.textContent = "Limpiar todos";
    vaciar.className = "favs-small-btn";
    vaciar.onclick = () => {
    localStorage.removeItem("favoritos");
    modal.remove();
    alert("Favoritos eliminados");
    };

    const titulo = document.createElement("h3");
    titulo.textContent = "Mis Favoritos";

    modal.appendChild(cerrar);
    modal.appendChild(vaciar);
    modal.appendChild(titulo);

    if (favoritos.length === 0) {
        const vacio = document.createElement("p");
        vacio.textContent = "No tienes favoritos aún.";
        modal.appendChild(vacio);
    } else {
        favoritos.forEach((p, i) => {
            const item = document.createElement("div");
            item.className = "fav-item";

            const img = document.createElement("img");
            img.src = p.imagen;

            const nombre = document.createElement("span");
            nombre.textContent = p.nombre;

            const eliminar = document.createElement("button");
            eliminar.textContent = "🗑";
            eliminar.style.marginLeft = "auto";
            eliminar.onclick = () => {
                let favs = JSON.parse(localStorage.getItem("favoritos")) || [];
                favs.splice(i, 1);
                localStorage.setItem("favoritos", JSON.stringify(favs));
                modal.remove();
                mostrarFavs();
            };

            item.appendChild(img);
            item.appendChild(nombre);
            item.appendChild(eliminar);
            modal.appendChild(item);
        });
    }

    document.body.appendChild(modal);
}
