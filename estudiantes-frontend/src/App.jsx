import Estudiante from "./components/estudiante"; 
import './App.css';
import { useCallback,useEffect,useState } from "react";
import { obtenerEstudiantes,eliminarEstudiante,agregarEstudiante } from './services/estudianteService';

export default function App(){
const [estudiantes,setEstudiantes] = useState ([]) ;
const [nombre,setNombre] = useState ("") ;
const [carrera,setCarrera]  = useState ("") ;

//manejador de carga de usuarios
const cargaEstudiantes = useCallback(async()=>{
  try{
    const datos= await obtenerEstudiantes();
    setEstudiantes(datos)
  }catch(error){
    console.error(error)
    alert(`No se pudieron cargar los estudiantes: ${error.message}`);
  }
}, []);



useEffect(()=>{cargaEstudiantes();},[cargaEstudiantes])

//manejador del envio del formulario
const handlerAgregar  = async (e) => {
  e.preventDefault();
  if(!nombre.trim() || !carrera.trim()){
    alert("Por favor completa nombre y carrera");
    return;
  }
  try{
    await agregarEstudiante(nombre,carrera)
    setNombre("")
    setCarrera("")
    await cargaEstudiantes();

  }
  catch(error){
    console.error(error); 
    alert(`No se pudo agregar el estudiante: ${error.message}`);
  }
};

//manejador del envio del formulario

const handlerEliminar= async(estudiante)=>{
  const confirmar= window.confirm(`¿Estas seguras que borras?: ${estudiante.nombre}`);
  if(!confirmar) return;

  try{
    await eliminarEstudiante(estudiante.id);
    await cargaEstudiantes();
  }
  catch(error){
    console.error(error);
    alert(`No se pudo eliminar el estudiante: ${error.message}`);
  }
}

return(
  <main className="contenedor">
    <h1>Lista de Estudiantes</h1>
    <form onSubmit={handlerAgregar}>
      <input type="text" placeholder="Nombre"
      value={nombre}
      onChange={(e)=>setNombre(e.target.value)}/>
      
      <input type="text" placeholder="Carrera"
      value={carrera}
      onChange={(e)=>setCarrera(e.target.value)}/>
      <button type="submit">Agregar estudiante</button>
    </form>
    <h2>Estudiantes Registrados</h2>
    <ul>
      {estudiantes.map((estudiante) => (
        <Estudiante key={estudiante.id} estudiante={estudiante}
        onEliminar={handlerEliminar }/>
      ))}
    </ul>
    <p>Total de estudiantes: {estudiantes.length}</p>
  </main>
);
}