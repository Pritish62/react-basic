function handleFormSubmit(event){
    event.preventDefault();
    console.log("form is submitted");
}

export function Form() {
    return (
        <form onSubmit={handleFormSubmit} action="">
            <input type="text" />
            <button type="submit">submit</button>
        </form>
    )
}