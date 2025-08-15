//CalcularAreaRectangulo

function multiplicar(base, altura) {
    let total = base * altura;
    console.log("El área del rectángulo es: " + total)
}

multiplicar(5, 10);
multiplicar(3, 10);
multiplicar(4, 8);
multiplicar(7, 5);

//Función Anónima

let cuadrado = function (numero) {
    console.log("el cuadrado es " + (numero * numero));
};
cuadrado(5);
cuadrado(7);

//Función Flecha

let cuadrado2 = (numero) => {
    console.log("el cuadrado es " + (numero * numero));
};
cuadrado2(5);
cuadrado2(7);

//Crear objeto

const celular = {
    marca: "Apple",
    modelo: "iphone16",
    bateria: 0,

    CargarBateria: function () {
        this.bateria += 10;

        console.log("el nivel de bateria es " + (this.bateria));
    },
};

celular.CargarBateria();
celular.CargarBateria();
celular.CargarBateria();


//Uso de forEach y filter

const nombres = ["Christian", "Eva", "Lourdes", "Nati", "Alexia", "Alberto"];
console.log(nombres);

nombres.forEach((nombre, index) => {
    console.log("nombre en la posición " + index + ": " + nombre)
})

let filtrados = nombres.filter( (nom) => nom.length > 5 );
console.log(filtrados);

//Manipulación de Strings

let frase ="Sporting Cristal campeón";

let mayusculas = frase.toUpperCase();
console.log("En mayusculas " + mayusculas);

let minusculas = frase.toLowerCase();
console.log("En minusculas " + minusculas);

let contar = frase.split(" ").length;
console.log("cantidad de palabras "+ contar);

let reemplazar = frase.replace("campeón", "bicampeon");
console.log("Frase modificada " + reemplazar);