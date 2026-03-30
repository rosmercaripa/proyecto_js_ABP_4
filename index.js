// Aplicación de consola en JavaScript

// 1. Función para operaciones matemáticas
function calcular(operacion, num1, num2) {
    switch (operacion) {
        case "sumar":
            return num1 + num2;
        case "restar":
            return num1 - num2;
        case "multiplicar":
            return num1 * num2;
        case "dividir":
            return num2 !== 0 ? num1 / num2 : "Error: división por cero";
        default:
            return "Operación no válida";
    }
}

// 2. Función con arreglo y filter
function filtrarNumerosMayores(arr, limite) {
    return arr.filter(num => num > limite);
}

// 3. Objeto usuario
function crearUsuario(nombre, edad, ciudad) {
    return {
        nombre,
        edad,
        ciudad,
        descripcion() {
            return `${this.nombre} tiene ${this.edad} años y vive en ${this.ciudad}`;
        }
    };
}

// 4. Bucle for
function tablaMultiplicar(numero) {
    let resultado = [];
    for (let i = 1; i <= 10; i++) {
        resultado.push(`${numero} x ${i} = ${numero * i}`);
    }
    return resultado;
}

// 5. Ejecución principal
function main() {
    console.log("=== Calculadora ===");
    console.log(calcular("sumar", 10, 5));

    console.log("=== Filtro ===");
    let numeros = [5, 10, 20, 30, 50];
    console.log(filtrarNumerosMayores(numeros, 20));

    console.log("=== Usuario ===");
    let usuario = crearUsuario("Juan", 30, "Santiago");
    console.log(usuario.descripcion());

    console.log("=== Tabla ===");
    console.log(tablaMultiplicar(5).join("\n"));
}

main();
