const contenedorPersonajes = document.getElementById("contenedorPersonajes");
const txtBuscar = document.getElementById("txtBuscar");
const btnBuscar = document.getElementById("btnBuscar");

let personajes = [];

async function obtenerPersonajes() {
    try {
        const respuesta = await fetch("https://thesimpsonsapi.com/api/characters");
        const datos = await respuesta.json();
        personajes = datos.results;
        mostrarPersonajes(personajes);
    } catch (error) {
        console.log("Ocurrió un error");
        console.log(error);
    }
};

function mostrarPersonajes(listaPersonajes) {
    contenedorPersonajes.innerHTML = "";
    listaPersonajes.forEach(function(personaje) {
    const imagen = "https://cdn.thesimpsonsapi.com/500" + personaje.portrait_path;
    const tarjeta = `
        <div class="col-md-4 mb-4">
            <div class="card h-100">
                <img
                    src="${imagen}"
                    class="card-img-top"
                    alt="${personaje.name}">
                <div class="card-body">
                    <h5 class="card-title">
                        ${personaje.name}
                    </h5>
                    <p>
                        <strong>Ocupación:</strong> ${personaje.occupation}
                    </p>
                    <p>
                        <strong>Estado:</strong> ${personaje.status}
                    </p>
                    <button class="btn btn-primary btnDetalle" data-id="${personaje.id}">Ver detalle</button>
                </div>
            </div>
        </div>
    `;
    contenedorPersonajes.innerHTML += tarjeta;
    });
    agregarEventosBotones();
};

function buscarPersonajes() {
    const texto = txtBuscar.value.trim();
    if (texto === "") {
        alert("Escribí un nombre para buscar.");
        return;
    }
    const resultados = personajes.filter(function(personaje) {
        return personaje.name.toLowerCase().includes(texto.toLowerCase());
    });
    if (resultados.length === 0) {
        contenedorPersonajes.innerHTML = `
            <p class="text-center">
                No se encontraron personajes.
            </p>
        `;
        return;
    }
    mostrarPersonajes(resultados);
}

function agregarEventosBotones() {
    const botones = document.querySelectorAll(".btnDetalle");
    botones.forEach(function(boton){
        boton.addEventListener("click", function(){
            const id = boton.dataset.id;
            obtenerDetalle(id);
        });
    });
};

async function obtenerDetalle(id) {
    try {
        const respuesta = await fetch(`https://thesimpsonsapi.com/api/characters/${id}`);
        const personaje = await respuesta.json();
        mostrarDetalle(personaje);
    } catch (error) {
        console.log(error);
    }
}

function mostrarDetalle(personaje) {
    const imagen = "https://cdn.thesimpsonsapi.com/500" + personaje.portrait_path;
    contenidoModal.innerHTML = `
        <div class="text-center">
            <img
                src="${imagen}"
                class="img-fluid mb-3"
                style="max-height:300px;">
            <h3>${personaje.name}</h3>
            <p><strong>Edad:</strong> ${personaje.age}</p>
            <p><strong>Nacimiento:</strong> ${personaje.birthday}</p>
            <p><strong>Género:</strong> ${personaje.gender}</p>
            <p><strong>Ocupación:</strong> ${personaje.occupation}</p>
            <p><strong>Estado:</strong> ${personaje.status}</p>
            <p><strong>Frase:</strong> ${personaje.phrases[0]}</p>
        </div>
    `;
    const modal = new bootstrap.Modal(document.getElementById("modalDetalle"));
    modal.show();
}

obtenerPersonajes();

btnBuscar.addEventListener("click", buscarPersonajes);