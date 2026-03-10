export function mudarStatus(event){

const botao = event.currentTarget
const img = botao.querySelector("img")

if(botao.classList.contains("naoAssistido")){
botao.classList.remove("naoAssistido")
botao.classList.add("assistido")

img.src = "./img/visibility.png"

botao.style.backgroundColor = "#00c853" 
}
else{

botao.classList.remove("assistido")
botao.classList.add("naoAssistido")

img.src = "./img/visibility_off.png"

botao.style.backgroundColor = "#ff5252" 
}

}