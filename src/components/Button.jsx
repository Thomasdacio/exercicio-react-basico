function Button({ label }){
    function buttonLabel(){
        alert(`A label desse botão é ${label} `)
    }

    return (
        <button onClick={buttonLabel}>
            Botão
        </button>
    )
}

export default Button