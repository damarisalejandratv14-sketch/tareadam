function validarFormulario(){

    let nombre = document.getElementById("nombre").value;
    let edad = document.getElementById("edad").value;
    let fecha = document.getElementById("fecha").value;
    let correo = document.getElementById("correo").value;

    if(nombre === "" || edad === "" || fecha === "" || correo === ""){
        alert("Llene todos los datos");
    }
    else{
        alert("Formulario enviado correctamente");
    }
}