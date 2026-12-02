//Servidor backend

const URL= "http://127.0.0.1:5000"

//servicio 1: Peticion para consulta todo 

export const obtenerEstudiantes= async()=>{
    const respuesta= await fetch(`${URL}/consultatodo`);
    if (!respuesta.ok){
        throw new Error("No se contesto la consulta")
    }
    const datos = await respuesta.json();
    return datos.alumnos;
}
   
//servicio 2: Peticion para guardar el alumno
export const agregarEstudiante= async(nombre,carrera)=>{
    const formData= new FormData();
    formData.append("txtNombre",nombre);
    formData.append("txtCarrera",carrera);

    const respuesta= await fetch(`${URL}/guardarAlumno`,
        {method:"POST",body:formData});

        if (!respuesta.ok){
        throw new Error("No se contesto el insert")
        }

         return await respuesta.json();
        
}

// servicio 2: Peticion para eliminar estudiante

export const eliminarEstudiante= async(id)=>{
    const respuesta= await fetch(`${URL}/eliminarAlumno/${id}`,{method:"DELETE"});

    if (!respuesta.ok){
        throw new Error("No se contesto el delete")
        }

         return await respuesta.json();
      
}