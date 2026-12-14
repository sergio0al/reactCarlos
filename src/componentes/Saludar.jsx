export function Saludar(props){
    const {nombre, children} = props
    
    return (
        <div>
            <h2>Hola, {nombre}</h2>
            {children}
        </div>
    )
}