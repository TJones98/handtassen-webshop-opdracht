function Button({tekst, isDisabled}) {
    return (
        <>
            <button type="button" disabled={isDisabled} onClick={() => {console.log(tekst)}}>
                {tekst}
            </button>
        </>
    );
}

export default Button;