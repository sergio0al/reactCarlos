import { Avatar } from "./Avatar"
import { Trash } from 'lucide-react';
import { Pencil } from 'lucide-react';
import { Form } from "../Form/form";
import { useState } from "react"


export function Persona(props){
    const {nombre, apellido, foto ,children, id, funBorrar, funForm} = props
    const [editar, setEditar] = useState(false);

    function guardar(nuevoNombre, nuevoApellido, nuevaFoto){
        funForm(id ,nuevoNombre, nuevoApellido, nuevaFoto)
        setEditar(false)
    }
    
    return(         
        <div className="border border-gray-400 box-border p-10 rounded-xl flex flex-col gap-3 justify-center items-center font-semibold">
            {editar ? (<PintarForm id={id} nombre={nombre} apellido={apellido} foto={foto} guardar={guardar}/>) : (
                <>
                    {children}
                    <h2>{nombre} {apellido}</h2>
                    <div className="flex gap-3 justify-center items-center text-sm">
                        <Trash className="cursor-pointer bg-red-600 text-white box-content p-2 rounded-xl" onClick={() => funBorrar(id)} />
                        <Pencil className="cursor-pointer bg-green-600 text-white box-content p-2 rounded-xl" onClick={() => setEditar(true)}/>
                    </div>
                </>
            ) }

        </div>
    )
}



export function PintarForm({ nombre, apellido, foto, guardar }){
    const [nuevoNombre, setNuevoNombre] = useState(nombre)
    const [nuevoApellido, setNuevoApellido] = useState(apellido)
    const [nuevaFoto, setNuevaFoto] = useState(foto)

    function enviar(e){
        e.preventDefault()
        guardar(nuevoNombre, nuevoApellido, nuevaFoto)
    }

    return(
    <form onSubmit={enviar} className="flex flex-col gap-3">
        <label className="flex flex-col">Nombre<input type="text" value={nuevoNombre} onChange={(e) => setNuevoNombre(e.target.value)} className="border rounded-md p-1" /></label>
        <label className="flex flex-col">Apellido<input type="text" value={nuevoApellido} onChange={(e) => setNuevoApellido(e.target.value)} className="border rounded-md p-1" /></label>
        <label className="flex flex-col">Foto<input type="text" value={nuevaFoto} onChange={(e) => setNuevaFoto(e.target.value)} className="border rounded-md p-1" /></label>
        <button type="submit">Guardar</button>
    </form>
    )
}