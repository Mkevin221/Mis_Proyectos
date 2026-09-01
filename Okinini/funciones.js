function calcularPrecioTotal(precioUnitario, cantidad) {
    const total = precioUnitario * cantidad;
    return total;
}

console.log(calcularPrecioTotal(5, 2));
console.log(calcularPrecioTotal(3, 4));
console.log(calcularPrecioTotal(7, 1));


function puedeResrvar(cantidad) {
    if (cantidad <= 2) {
        return true;
    } else {
        return false;
    }
} 
if (puedeResrvar(2)) {
    console.log("Reserva confirmada.");

}else {
    console.log("Lo siento, no puedes reservar la cantidad solicitada.");
}

function puedeReservar(cantidad) {
    return cantidad <= 2;
}