function actualizar(){

    const fecha = new Date();

    document.getElementById("day").textContent =
        String(fecha.getDate()).padStart(2,"0");

    document.getElementById("month").textContent =
        String(fecha.getMonth()+1).padStart(2,"0");
}

actualizar();
setInterval(actualizar,1000);

document.getElementById("clock").textContent =
    fecha.toLocaleTimeString("es-AR",{
        hour:"2-digit",
        minute:"2-digit"
    });