export function excluirFilme(event){

    const filme = event.target.closest(".filme")
    filme.remove()

}