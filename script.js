const startBtn = document.getElementById("startBtn")
const startScreen = document.getElementById("startScreen")
const mainContent = document.getElementById("mainContent")
const music = document.getElementById("music")

const yesBtn = document.getElementById("yes")
const noBtn = document.getElementById("no")

const success = document.getElementById("success")

// abrir carta

startBtn.onclick = () => {

startScreen.style.display="none"
mainContent.style.display="block"

music.play()

crearCorazones()

}

// corazones flotando

function crearCorazones(){

const container = document.querySelector(".hearts")

setInterval(()=>{

const heart=document.createElement("div")

heart.innerHTML="💖"

heart.style.position="fixed"
heart.style.left=Math.random()*100+"vw"
heart.style.top="100vh"
heart.style.fontSize="20px"
heart.style.animation="flotar 6s linear"

container.appendChild(heart)

setTimeout(()=>{

heart.remove()

},6000)

},500)

}

// boton NO se escapa

noBtn.addEventListener("mouseover",()=>{

const x=Math.random()*300
const y=Math.random()*300

noBtn.style.transform=`translate(${x}px,${y}px)`

})

// boton YES

yesBtn.addEventListener("click",()=>{

mainContent.style.display="none"

success.style.display="flex"

setTimeout(()=>{

document.querySelector(".heartFill").style.height="100%"

},500)

})

// abrir imagen

function abrirFoto(src){

const visor=document.getElementById("visorImagen")
const foto=document.getElementById("fotoGrande")

foto.src=src

visor.style.display="flex"

}

// cerrar imagen

function cerrarFoto(){

document.getElementById("visorImagen").style.display="none"

}