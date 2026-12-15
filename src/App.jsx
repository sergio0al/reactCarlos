import { use, useState } from 'react'
import { Caja } from './componentes/Card/Caja'
import { Select } from './componentes/Selelctor/Select'
import { AnadirBtn } from './componentes/Form/Form'
import { Header } from './componentes/Header'
import './App.css'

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



function App() {
  const [grupo, setGrupo] = useState("DAW1")
  const [listaClases, setListaClases] = useState(clases)
  const [enlace, setEnlace] = useState()


  function controlGrupo(e){
    setGrupo(e.target.value)
  }

  const clase = clases.find((p) => p.siglas === grupo)


  console.log(listaClases)

  function anadirUsuario({nombre, apellido, foto}){
    const clase = listaClases.find(p => p.siglas === grupo)
    clase.alumnos.push({nombre, apellido, foto})
  }



  return (
    <div>

      <Header fnEnlace={setEnlace}/>


      <AnadirBtn fnAnadir={anadirUsuario}/>
      {clases.map((p) => (
        <Caja key={p.id} grupo={p.siglas} alumnos={p.alumnos}/>
      ))}

      <hr className='h-3 my-10 bg-black'/>

      <Select value={grupo} onChange={controlGrupo} opciones={clases}/>

      {clase && (
        <Caja key={clase.siglas} grupo={clase.siglas} alumnos={clase.alumnos}/>
      )}
    </div>
  )
}


export default App