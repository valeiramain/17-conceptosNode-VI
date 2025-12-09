// cuando uso type='module' en package.json,  se usa import y export
import {multiplicar,dividir} from './3-calculadoraParte2.js'

// cuando uso type='commonjs' en package.json, se usa require
// const calculadora = require('./2-calculadoraParte1')

console.log('Hola Munfo desde Node.js 🎅')

/*
git flow:
feature/funcionalidad
fix/arreglo-bug
release/agregarMejoras
*/

// ejemplo con commonjs:
// console.log('sumamos 2 numeros: ',calculadora.sumar(20,35))
// console.log('restamos 2 numeros: ',calculadora.restar(20,15))

// ejemplo con module:
console.log('multiplicamos 2 numeros: ',multiplicar(5,35))
console.log('dividimos 2 numeros: ', dividir(250,20))