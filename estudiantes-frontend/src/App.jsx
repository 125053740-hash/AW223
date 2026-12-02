import Estudiante from "./components/estudiante"; 
import './App.css';
import { useState,useEffect } from "react";
import { obtenerEstudiantes,eliminarEstudiante,guardarEstudiante, agregarEstudiante } from '../src/services/estudianteService';

export default function App(){
const [estudiantes,setEstudiantes] = useState ([]) ;
const [nombre,setNombre] = useState ("") ;
const [carrera,setCarrera]  = useState ("") ;

//manejador de carga de usuarios
const cargaEstudiantes = async()=>{
  try{
    const datos= await obtenerEstudiantes();
    setEstudiantes(datos)
  }catch(error){
    console.error(error)
  }
 
};



useEffect(()=>{cargaEstudiantes();},[])

//manejador del envio del formulario
const handlerAgregar  = async (e) => {
  e.preventDefault();
  if(!nombre.trim() || !carrera.trim){
    alert("Por favor completa nombre y carrera");
    return;
  }
  try{
    await agregarEstudiante(nombre,carrera)
    setNombre("")
    setCarrera("")
    cargaEstudiantes();

  }
  catch(error){
    console.error(error); 

  }
};

//manejador del envio del formulario

const handlerEliminar= async(estudiante)=>{
  const confirmar= window.confirm(`¿Estas seguras que borras?: ${estudiante.nombre}`);
  if(!confirmar) return;

  try{
    await eliminarEstudiante(estudiante.id);
    cargaEstudiantes();
  }
  catch(error){
    console.error(error);
}
 return(

  <main className="contenedor">
    <h1>Lista de Estudiantes</h1>
    <form action=""></form>
    <form onSubmit={handlerAgregar}>
      <input type="text" placeholder="Nombre"
      value={nombre}
      onChange={(e)=>setNombre(e.target.value)}/>
      
      <input type="text" placeholder="Carrera"
      value={carrera}
      onChange={(e)=>setCarrera(e.target.value)}/>
      <button type="submit">Agregar estudiante</button>
       
      <button type="button">Agregar</button>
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
}