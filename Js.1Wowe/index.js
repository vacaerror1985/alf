/*alert('Funciona')

var nombre = 'Jeremy ';
let apellido = ' Garcia';
let edad = 17;

console.log ( ' el usuario ' + nombre  +  apellido + ' tiene ' + edad + ' años ')

//Rectangulo

let ancho = Number (prompt('Ingrese el ancho del rectangulo'))
let largo = Number (prompt('Ingrese el largo del rectangulo'))

let area = ancho * largo
document.write('El área es ' + area)
alert ('El área es ' + area)
console.log('El área es ' + area)

*/
function Ejercicio1() {
    const valor = 2200000
    let cantidad = Number (prompt ('Ingrese cantidad de computadores'))
    let total = valor * cantidad
    let descuento = total * 0.15 
    let totalF = total - descuento
    document.write ('El valor a pagar es ' + totalF + ' y el descuento fue de ' + descuento)
}
function Ejercicio2() {
    const credito = 200000
    let Matricula = Number (prompt ('Ingrese el valor de la matricula'))
    let descuento = Matricula * 0.10
    let Vmatricula =   credito - descuento
    document.write ('El valor a pagar es ' + Vmatricula )
}
