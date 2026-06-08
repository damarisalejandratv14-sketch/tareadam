async function obtenerClima() {
    var ciudad = document.getElementById("ciudad").value;
    var apiKey = "e8039655b687e7180c160610cdc30df6";
    var url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;
    try {
        var respuesta = await fetch(url);
        if (!respuesta.ok) {
            throw new Error("Ciudad no encontrada");
        }
        var datos = await respuesta.json();
        document.getElementById("resultado").innerHTML =
        `El clima en ${datos.name} es ${datos.weather[0].description}
        con una temperatura de ${datos.main.temp}°C.`;

    } catch(error) {
        document.getElementById("resultado").innerHTML =
        "Error al obtener el clima: " + error.message;

    }
}