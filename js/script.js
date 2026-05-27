
let carrito = JSON.parse(localStorage.getItem('carrito')) || []

function agregar(nombre, precio){
    carrito.push({nombre,precio})
    localStorage.setItem('carrito', JSON.stringify(carrito))
    mostrar()
}

function mostrar(){
    let lista = document.getElementById('carrito')

    lista.innerHTML = ""
    let total = 0

    carrito.forEach((item, index) => {
        let li = document.createElement('li')
        li.textContent =  `${item.nombre} + $ ${item.precio.toFixed(2)}`
        let btn = document.createElement('button')
        btn.textContent = 'Eliminar'
        btn.onclick = () => eliminar(index)
        li.appendChild(btn)

        lista.appendChild(li)
        total += item.precio

    })

    document.getElementById("total").textContent = "Total: $" + total.toFixed(2)

}

function eliminar(indice){
    carrito.splice(indice, 1)
    localStorage.setItem('carrito',JSON.stringify(carrito))
    mostrar()
}

function vaciar(){
    carrito = []
    localStorage.removeItem('carrito')
    mostrar()
}

mostrar()
