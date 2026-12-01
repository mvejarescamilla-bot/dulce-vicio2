async function cargarComponente(ruta, contenedorId) {
    const contenedor = document.getElementById(contenedorId);

    try {
        const respuesta = await fetch(ruta);

        if (!respuesta.ok) {
            throw new Error(`No se pudo cargar ${ruta}: ${respuesta.status}`);
        }

        contenedor.innerHTML = await respuesta.text();
    } catch (error) {
        console.error(error);
        contenedor.innerHTML = `<p>No se pudo cargar una parte de la página. Comprueba que estés ejecutando el proyecto desde un servidor local o desde GitHub Pages.</p>`;
        throw error;
    }
}

async function iniciarPagina() {
    try {
        await Promise.all([
            cargarComponente("componentes/header.html", "header"),
            cargarComponente("componentes/main.html", "main"),
            cargarComponente("componentes/footer.html", "footer")
        ]);
    } catch (error) {
        console.error("La página no pudo cargarse por completo.", error);
    }
}

iniciarPagina();
