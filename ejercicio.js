// 1. Declarar una variable nombre y mostrarla en consola
let nombre = "WALDHER";
console.log(nombre);

// 2. Declarar dos variables a y b y mostrar su suma
let a = 10;
let b = 7;
console.log(a + b);

// 3. Declarar una variable edad e imprimir un mensaje con ella
let edad = 20;
console.log("Tengo " + edad + " años");

// 4. Convertir un número a cadena usando .toString()
let numero = 1234567;
console.log(numero.toString());

// 5. Declarar una constante PI y mostrar su valor
const PI = 3.1416;
console.log(PI);

// 6. Calcular el área de un rectángulo (base × altura)
let base = 15;
let altura = 8;
let area = base * altura;
console.log("Área del rectángulo: " + area);

// 7. Calcular el residuo de una división usando %
let residuo = 10 % 4;
console.log("Residuo: " + residuo);

// 8. Incrementar una variable con ++
let contador = 0;
contador++;
console.log(contador);

// 9. Comparar dos números usando operadores
let x = 8;
let y = 12;
console.log(x > y);   // false
console.log(x < y);   // true
console.log(x == y);  // false

// 10. Evaluar si un número es mayor que 10
let num = 15;
console.log(num > 10);

// 11. Determinar si un número es par o impar
let n = 7;
if (n % 2 === 0) {
  console.log("Es par");
} else {
  console.log("Es impar");
}

// 12. Verificar si una persona es mayor de edad (≥ 18)
if (edad >= 18) {
  console.log("Mayor de edad");
} else {
  console.log("Menor de edad");
}

// 13. Comparar dos números usando if...else
if (x > y) {
  console.log("x es mayor");
} else {
  console.log("y es mayor");
}

// 14. Clasificar una nota (0–20) como aprobado o desaprobado
let nota = 14;
if (nota >= 11) {
  console.log("Aprobado");
} else {
  console.log("Desaprobado");
}

// 15. Usar switch para mostrar el día de la semana
let dia = 3;
switch (dia) {
  case 1: console.log("Lunes"); break;
  case 2: console.log("Martes"); break;
  case 3: console.log("Miércoles"); break;
  case 4: console.log("Jueves"); break;
  case 5: console.log("Viernes"); break;
  case 6: console.log("Sábado"); break;
  case 7: console.log("Domingo"); break;
  default: console.log("Día inválido");
}

// 16. Imprimir números del 1 al 10 con for
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 17. Sumar los números del 1 al 100
let suma = 0;
for (let i = 1; i <= 100; i++) {
  suma += i;
}
console.log("Suma del 1 al 100: " + suma);

// 18. Mostrar la tabla de multiplicar de un número
let numeroTabla = 5;
for (let i = 1; i <= 10; i++) {
  console.log(numeroTabla + " x " + i + " = " + (numeroTabla * i));
}

// 19. Contar del 10 al 1 usando while
let j = 10;
while (j >= 1) {
  console.log(j);
  j--;
}

// 20. Recorrer un arreglo e imprimir sus elementos
let frutas = ["Manzana", "Banana", "Naranja"];
for (let fruta of frutas) {
  console.log(fruta);
}


