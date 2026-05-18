function validarFormulario() {
    var texto1 = document.getElementById("inputUno").value
    var texto2 = document.getElementById("inputDos").value
    var check1  = document.getElementById("checkUno").checked
    var check2  = document.getElementById("checkDos").checked
    var seleccion = document.getElementById("seleccion").value

    
    if (texto1 === "" || texto2 === "") {
        window.alert("Debes llenar los dos campos de texto")
        return
    }
    if (!check1 || !check2) {
        window.alert("Debes marcar las dos opciones")
        return
    }
    if (seleccion === "") {
        window.alert("Debes seleccionar una opción del listado")
        return
    }

    var ventana = window.open("", "", "height=250,width=350")
    ventana.document.write("<html><head><title>Datos ingresados</title></head>")
    ventana.document.write("<body style='font-family:Arial; padding:16px; background:#F0F0EA'>")
    ventana.document.write("<h3 style='background:#89A5C4;color:white;padding:6px'>Formulario enviado</h3>")
    ventana.document.write("<p>Texto 1: " + texto1 + "</p>")
    ventana.document.write("<p>Texto 2: " + texto2 + "</p>")
    ventana.document.write("<p>Check 1: marcado</p>")
    ventana.document.write("<p>Check 2: marcado</p>")
    ventana.document.write("<p>Selección: " + seleccion + "</p>")
    ventana.document.write("</body></html>")
}

function verificarFechas() {
    var inicio  = document.getElementById("fechaInicio").value
    var cierre  = document.getElementById("fechaCierre").value

    if (inicio === "" || cierre === "") {
        window.alert("Debes ingresar las dos fechas")
        return
    }

    var fechaInicio = new Date(inicio)
    var fechaCierre = new Date(cierre)

    if (fechaInicio > fechaCierre) {
        window.alert("Error: la fecha de inicio no puede ser mayor que la fecha de cierre")
    } else {
        var ventana = window.open("", "", "height=220,width=320")
        ventana.document.write("<html><head><title>Fechas</title></head>")
        ventana.document.write("<body style='font-family:Arial; padding:16px; background:#F0F0EA'>")
        ventana.document.write("<h3 style='background:#89A5C4;color:white;padding:6px'>Fechas correctas</h3>")
        ventana.document.write("<p>Inicio: " + inicio + "</p>")
        ventana.document.write("<p>Cierre: " + cierre + "</p>")
        ventana.document.write("</body></html>")
    }
}


function hacerGrande() {
    document.getElementById("textoJS").style.fontSize = "24px"
}

function hacerRojo() {
    document.getElementById("textoJS").style.color = "red"
}

function ocultarTexto() {
    document.getElementById("textoJS").style.display = "none"
}

function mostrarTexto() {
    document.getElementById("textoJS").style.display = "block"
}

function restaurar() {
    var texto = document.getElementById("textoJS")
    texto.style.fontSize = "14px"
    texto.style.color    = "#333"
    texto.style.display  = "block"
}