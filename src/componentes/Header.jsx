import { useEffect } from "react"

export function Header(){
    return(
    <header>
        <nav className="flex justify-center m-auto my-10 content-center">
            <a className="text-xl box-border px-10 border-r" href="/">Home</a>
            <a className="text-xl box-border px-10 border-r" href="/alumnos">Alumnos</a>
            <a className="text-xl box-border px-10" href="/nuevo">Nuevo</a>
        </nav>
    </header>)
}