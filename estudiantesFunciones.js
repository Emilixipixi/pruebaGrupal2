    // nombre: "Goku Kakaroto",
    // correo: "saiyan@gmail.com",
    // cedula: "1928374684",


let index_global=-1 ///para editar

mostrarIndice=function(){
    mostrarTexto("valorIndice",index_global)
}


//buscar elemento por nombre
buscarElementoxCedula = function () {
    let cedula = recuperarTexto("txtbuscarXCedula")
    let mensaje=""

    if (cedula != "") {

        let estudianteEncontrado = null
        let i_estudiante = null
        for (let i = 0; i < estudiantes.length; i++) {
            let estudianteActual = estudiantes[i]
            if (estudianteActual.cedula == cedula) {

                estudianteEncontrado = estudianteActual
                i_estudiante = i
                mensaje=""
                mostrarTexto("lblErrorBuscarXCedula",mensaje)   
                break
            }
        }
        if (estudianteEncontrado != null) {
            mostrarEstudianteXindice(i_estudiante)

            mostrarTexto("lblErrorBuscarXCedula",mensaje)    
        } else {
            mensaje+="Estudiante no encontrado por cedula"
            mostrarTexto("lblErrorBuscarXCedula",mensaje)
        }


    }else{
        
        mensaje+="Escriba cedula del estudiante a buscar"
        mostrarTexto("lblErrorBuscarXCedula",mensaje)
    }

}



//mostrar elemento por indice
mostrarEstudianteXindice=function(i){
    estudianteActual=estudiantes[i]
    mostrarTextoEnCaja("nombreCaja",estudianteActual.nombre)
    mostrarTextoEnCaja("correoCaja",estudianteActual.correo)
    mostrarTextoEnCaja("cedulaCaja",estudianteActual.cedula)
 
    index_global=i //ayudar a editar si necesario
    mostrarIndice();//ver si cambia el indice

}
//agregar elemento
agregarEstudiante=function(estudianteAgr){
    estudiantes.push(estudianteAgr)
    alert("EstudianteAgregadoCorrectamente")
    index_global=estudiantes.length-1

    mostrarIndice();//ver si cambia el indice

}

//actualizar elemento

actualizarEstudiante=function(estudianteAct){
    buscarElementoxCedula(estudianteAct.cedula) // cambia el indice global foco si existe diferente a -1

    if(index_global!==-1){
        estudiantes[index_global]=estudianteAct
        mostrarIndice();//ver si cambia el indice
        alert("Estudiante Actualizado Correctamente")
    }else{
        alert("estudiante a actualizar no capturado")
    }
    

}

//eliminar elemento por indice

eliminar=function(index) {
  const confirmar = confirm("¿Estás seguro de que deseas eliminar este estudiante: "+estudiantes[index].nombre+" ?");
  if (confirmar) {
    estudiantes.splice(index, 1); 
    mostrarEstudiantes();
    alert("Estudiante eliminado correctamente.");
    limpiarNuevo()

  } else {
    alert("Operación cancelada.");
  }
}





// calcularValores=function(){

//     for(let i=0;i<estudiantes.length;i++){

//         let estudianteActual=estudiantes[i]

//         numeroEstudiantes=i+1
//         valorInventario+=(estudianteActual.stock)*(estudianteActual.precio).toFixed(2)
//         stockTotal+=estudianteActual.stock
//     }    

//     mostrarTexto("lblnumPro",numeroEstudiantes)
//     mostrarTexto("lblValorInventario",valorInventario)
//     mostrarTexto("lblsumaStock",stockTotal)
// }


// mostrarTabla

mostrarEstudiantes=function(){
    let compTabla=document.getElementById("tablaEstudiantes")

    let contenidoTabla="<table><tr> <th>NOMBRE</th> <th>CORREO</th> <th>CEDULA</th> <th>Acciones</th>   </tr>"
    let elementoEstudiante

    for(let i=0;i<estudiantes.length;i++){
        elementoEstudiante=estudiantes[i]
        contenidoTabla+=
        "<tr>"+
        "<td>"+elementoEstudiante.nombre+"</td>"+
        "<td>"+elementoEstudiante.correo+"</td>"+
        "<td>"+elementoEstudiante.cedula+"</td>"+
        "<td>"+
            "<input type='button' id='editarItemBoton' value='editar' onclick='mostrarEstudianteXindice("+i+")'/>"+
            "<input type='button' id='eliminarItemBoton' value='eliminar' onclick='eliminar("+i+")'/>"

        +"</td>"
        +"</tr>"

    }

    contenidoTabla+="</table>";
    compTabla.innerHTML=contenidoTabla;

    mostrarIndice();
    calcularValores()

}
///agregarNuevoLimpiar
limpiarNuevo=function(){
    cadenaVacia=""

    mostrarTextoEnCaja("nombreCaja",cadenaVacia)
    mostrarTextoEnCaja("correoCaja",cadenaVacia)
    mostrarTextoEnCaja("cedulaCaja",cadenaVacia)
  

    index_global=-1

    mostrarIndice();//ver si cambia el indice

    mostrarTexto("lblErrorNombre",cadenaVacia)
    mostrarTexto("lblErrorCorreo",cadenaVacia)
    mostrarTexto("lblErrorCedula",cadenaVacia)

    mostrarTexto("lblErrorBuscarXCedula",cadenaVacia)

}





// guardar
guardar=function(){
    let valorNombre=recuperarTexto("nombreCaja")
    let valorCorreo=recuperarTexto("correoCaja")
    let valorCedula=recuperarTexto("cedulaCaja")


    let validacionNombre=validarNombre(valorNombre)
    let validacionCorreo=validarCorreo(valorCorreo)
    let validacionCedula=validarCedula(valorCedula)


    let estudianteTrabajo={}

    if(validacionNombre & validacionCorreo & validacionCedula ){

        estudianteTrabajo.nombre=valorNombre
        estudianteTrabajo.correo=valorCorreo
        estudianteTrabajo.cedula=valorCedula

        //agregarnuevo
        if(index_global==-1){
            agregarEstudiante(estudianteTrabajo)

        }else{
            actualizarEstudiante(estudianteTrabajo)
        }
        limpiarErroreslbl()

    }

    mostrarEstudiantes()
    


}




limpiarErroreslbl=function(){

    cadenaVacia=""
    mostrarTexto("lblErrorNombre",cadenaVacia)
    mostrarTexto("lblErrorCorreo",cadenaVacia)
    mostrarTexto("lblErrorCedula",cadenaVacia)

    mostrarTexto("lblErrorBuscarXCedula",cadenaVacia)
}