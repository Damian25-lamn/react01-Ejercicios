
function HolaMundo( props: {name: string}) {
    const handleCLick = () => {
        alert(`click componente ${props.name}`)
    }

    return (
        <>
            <h4>Hola mundo {props.name}</h4>
            <b>Ejemplo de Componente REACT!</b>
            <button onClick={handleCLick}>Click</button>
        </>
    )
}

export default HolaMundo;