const listaCarrito = document.getElementById("lista-carrito");
const totalSpan = document.getElementById("total");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// ---------------------------
// Mostrar carrito
// ---------------------------
function mostrarCarrito() {

    listaCarrito.innerHTML = "";

    let total = 0;

    carrito.forEach((producto, indice) => {

        const li = document.createElement("li");

        li.innerHTML = `
            ${producto.nombre}
            x${producto.cantidad}
            - $${producto.precio * producto.cantidad}

            <button class="eliminar" data-id="${indice}">
                ❌
            </button>
        `;

        listaCarrito.appendChild(li);

        total += producto.precio * producto.cantidad;

    });

    totalSpan.textContent = total;

    localStorage.setItem("carrito", JSON.stringify(carrito));

    agregarEventosEliminar();

}

// ---------------------------
// Agregar producto
// ---------------------------
function agregarProducto(nombre, precio){

    const existe = carrito.find(p => p.nombre === nombre);

    if(existe){

        existe.cantidad++;

    }else{

        carrito.push({
            nombre,
            precio,
            cantidad:1
        });

    }

    mostrarCarrito();

}

// ---------------------------
// Eliminar producto
// ---------------------------
function agregarEventosEliminar(){

    document.querySelectorAll(".eliminar").forEach(btn=>{

        btn.addEventListener("click", ()=>{

            carrito.splice(btn.dataset.id,1);

            mostrarCarrito();

        });

    });

}

// ---------------------------
// Botones Agregar
// ---------------------------
document.querySelectorAll(".agregar").forEach(boton=>{

    boton.addEventListener("click", ()=>{

        agregarProducto(
            boton.dataset.producto,
            Number(boton.dataset.precio)
        );

    });

});

// ---------------------------
// Vaciar carrito
// ---------------------------
document.getElementById("vaciar").addEventListener("click",()=>{

    if(confirm("¿Deseas vaciar el carrito?")){

        carrito=[];

        mostrarCarrito();

    }

});

// ---------------------------
// Comprar
// ---------------------------
document.getElementById("comprar").addEventListener("click",()=>{

    if(carrito.length===0){

        alert("El carrito está vacío.");

        return;

    }

    alert("Gracias por tu compra.");

    carrito=[];

    mostrarCarrito();

});

// ---------------------------
// Inicio
// ---------------------------
mostrarCarrito();