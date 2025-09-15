
let grid = document.querySelector('.squares')
let container = document.querySelector('.container')
let vol = document.querySelector('.vol')
let tamanhoQuadrado = document.querySelector('.va')
// for(i = 0; i < 16 ; i++){
// quadrado[i] = document.createElement('div')
// grid.classList.add('quadrado')
// grid.appendChild(quadrados)
// console.log(quadrados)
// }
const input = document.querySelector('.number')
const gerar = document.querySelector('.gerar')
let opacity = 0.5
// for(i = 0; i < 16 ; i++){
// quadrado[i] = document.createElement('div')
// grid.classList.add('quadrado')
// grid.appendChild(quadrados)
// console.log(quadrados)
// }



    vol.addEventListener('input', gerarQ)

    function gerarQ(e){
    grid.innerHTML = ''
    tamanhoQuadrado.textContent = `${vol.value} x ${vol.value} `
    const tamanho = vol.value * vol.value
    console.log(tamanho)
    console.log(vol.value)
    for(i = 0; i < tamanho; i++){
            let quadrado = document.createElement('div')
            quadrado.classList.add('quadrado')
            container.style.width = `${vol.value * 10}px`
            container.style.height = `${vol.value * 10}px`
            grid.appendChild(quadrado)
            

    quadrado.addEventListener('mouseover', (e) => {
        const novacor = Math.floor(Math.random() * 1000000)
        e.target.style.backgroundColor = `#${novacor}`
        e.target.style.opacity = Number(e.target.style.opacity) + 0.05
        console.log( e.target.style.opacity = Number(e.target.style.opacity) + 0.25)
    })
    }
    }


// let quadrado2 = document.createElement('div')
// quadrado2.classList.add('quadrado')
// grid.appendChild(quadrado2)


console.log(novacor)