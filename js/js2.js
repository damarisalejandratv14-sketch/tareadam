function convertirBase(){

    var origen = document.getElementById("baseOrigen").value;
    var numero = document.getElementById("numero").value;
    var destino = document.getElementById("baseDestino").value;

    if(origen == "" || numero == "" || destino == ""){
        alert("Llene todos los datos");
    }
    else{
        var decimal = parseInt(numero, origen);
        var resultado = decimal.toString(destino);

        document.getElementById("resultado").value = resultado.toUpperCase();
    }
}