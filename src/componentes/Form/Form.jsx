import { Form } from "lucide-react"
import { useState } from "react"


export function AnadirBtn({fnAnadir}){
    const [anadir, setAnadir] = useState(false)

    function guardar(nombre, apellido, foto){
        fnAnadir(nombre, apellido, foto)
        setAnadir(false);
    }

    return(
        <>
            {anadir ? (<FormAnadir fnGuardar={guardar} />) :
            (<button className="border bg-gray-400 font-bold box-border p-3 rounded-md m-auto" onClick={() => setAnadir(true) }>Añadir</button>)
            }
        </>
    )
}




export function FormAnadir({fnGuardar}){


    return(
        <>
            <form onSubmit={fnGuardar}>
                <label htmlFor="">Nombre<input type="text" /></label>
                <label htmlFor="">Apellido<input type="text" /></label>
                <label htmlFor="">Foto<input type="text" /></label>
                <button>Guardar</button>
            </form>
        </>
    )
}

