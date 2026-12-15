import { use, useEffect, useState } from "react";
import { Header } from "../componentes/Header";
import { Select } from "../componentes/Selelctor/Select";



const clases = [
  {
    id: 1,
    siglas: "DAW1",
    nombre: "Desarrollo de Aplicaciones Web",
    grado: "Superior",
    curso: 1,
    alumnos: [
      { id: 1, nombre: "Ana",    apellido: "García",    foto: "https://i.pravatar.cc/150?img=1" },
      { id: 2, nombre: "Luis",   apellido: "Martínez",  foto: "https://i.pravatar.cc/150?img=2" },
      { id: 3, nombre: "Marta",  apellido: "López",     foto: "https://i.pravatar.cc/150?img=3" },
      { id: 4, nombre: "Pablo",  apellido: "Sánchez",   foto: "https://i.pravatar.cc/150?img=4" },
    ],
  },
  {
    id: 2,
    siglas: "DAW2",
    nombre: "Desarrollo de Aplicaciones Web",
    grado: "Superior",
    curso: 2,
    alumnos: [
      { id: 5, nombre: "Lucía",  apellido: "Fernández", foto: "https://i.pravatar.cc/150?img=5" },
      { id: 6, nombre: "Javier", apellido: "Romero",    foto: "https://i.pravatar.cc/150?img=6" },
      { id: 7, nombre: "Sara",   apellido: "Navarro",   foto: "https://i.pravatar.cc/150?img=7" },
      { id: 8, nombre: "Diego",  apellido: "Torres",    foto: "https://i.pravatar.cc/150?img=8" },
    ],
  },
];





export function Alumnos(){

    useEffect((
        let [grupo, setGrupo] = useState("DAW1")

        let clase = clase.find((p) => p.siglas == grupo)

    ),[grupo])

    return(
        <>
            <Header/>
            <h2>Listado de alumnos!</h2>
            <Select/>
            
        </>
    )
}