// crear un programa que reciba dos argumento y  genere un numero aleatorio entre esos dos valores.
// si no me pasan los argumentos entonces por defecto usare el valor del 1 al 100

function getRandomIntInclusive(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1) + min);
}

// guarda en argumentos lo que el usuario cargue en la terminal 
const argumentos = process.argv.splice(2)
console.log(argumentos)

let min = 1
let max = 100

if (argumentos.length !== 0) {
    const minParseado = parseInt(argumentos[0])
    const maxParseado = parseInt(argumentos[1])

    if (!isNaN(minParseado) && !isNaN(maxParseado)) {
        if (minParseado < maxParseado) {
            min = minParseado
            max = maxParseado
        } else if (minParseado > maxParseado) {
            min = maxParseado
            max = minParseado
        } else {
            console.log('Los números ingresados son iguales: ', minParseado, ' y ', maxParseado,',en su lugar crearemos el número con valores del 1 al 100')
        }

    } else if (!isNaN(minParseado) && isNaN(maxParseado)) {
        min = minParseado
        max = 100
        console.log('No se pudo usar el número máximo, en su lugar usaremos 100.', min, ' ', max)
    } else if (isNaN(minParseado) && !isNaN(maxParseado)) {
        min = 1
        max = maxParseado
        console.log('No se pudo usar el número mínimo, en su lugar usaremos 1.', min, ' ', max)
    } else {
        console.log('No se pudieron usar los número usados por el usuario, en su lugar crearemos el número con valores del 1 al 100')
    }
}

console.log('El número aleatorio creado es: ', getRandomIntInclusive(min, max))
