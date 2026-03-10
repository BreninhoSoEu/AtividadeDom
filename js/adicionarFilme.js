import { nomeFilme, generoFilme, catalogo } from "./elementos.js"
import { mudarStatus } from "./statusFilme.js"
import { excluirFilme } from "./excluirFilme.js"

export function adicionarFilme(){

const nome = nomeFilme.value
const genero = generoFilme.value

if(nome === "" || genero === ""){
alert("Preencha os campos")
return
}

const div = document.createElement("div")
div.classList.add("filme")

div.innerHTML = `
<img src="./img/Movie.png" width="100">
<h3>${nome}</h3>
<p>${genero}</p>

<button class="status naoAssistido">
<img src="./img/visibility_off.png" width="22">
</button>

<button class="excluirBtn">
<img src="./img/delete.png" width="18">
</button>
`

catalogo.appendChild(div)

div.querySelector(".status").addEventListener("click", mudarStatus)
div.querySelector(".excluirBtn").addEventListener("click", excluirFilme)

nomeFilme.value = ""
generoFilme.value = ""

}