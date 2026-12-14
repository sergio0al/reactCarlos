import { useState } from "react";
import { Avatar } from "./Avatar";
import { Persona } from "./Persona";

export function Caja(props){
    const { grupo, alumnos } = props
    const [lista, setLista] = useState(alumnos)

    function borrarAlumno(id){
        setLista(lista.filter((p) => p.id !== id))
    }

    function editarAlumno(id, nombre, apellido, foto){
        setLista(lista.map((p) =>
            p.id === id ? { ...p, nombre, apellido } : p
        ))
    }

    function anadirAlumno(nombre, apellido, foto){
        const nuevoAlumno = { id: nombre, apellido, foto }
        setLista((antes) => [...antes, nuevoAlumno])
    }

    return(
        <div className="max-w-300 m-auto border border-gray-400 rounded-xl p-10 mt-10">
            <h2 className="text-3xl font-bold mb-10 tracking-widest">{grupo}</h2>
            <div className="flex gap-10 justify-between">
                {lista.map((p) => (
                    <Persona key={p.id} id={p.id} nombre={p.nombre} apellido={p.apellido} foto={p.foto} funBorrar={borrarAlumno} funForm={editarAlumno}>
                        <Avatar photo={p.foto}/>
                    </Persona>
                ))}
            </div>
        </div>
    )
}