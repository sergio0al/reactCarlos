export function Avatar(props){
    const {photo} = props
    return(
        <div className="w-full h-full rounded-full overflow-hidden border-6 border-black">
            <img src={photo} alt="Avatar"/>
        </div>
    )
}