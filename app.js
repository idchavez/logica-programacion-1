const num1 = Number(prompt("Ingresa el primer numero: "));
const num2 = Number(prompt("Ingresa el segundo numero: "));
const num3 = Number(prompt("Ingresa el tercer numero: "));

const arrayNums = [num1, num2, num3];
let temporal = 0;

if (num1 == num2 && num2 == num3) {
    console.log(`Los numeros son iguales -> ${num1} = ${num2} = ${num3}`);
} else {
    for(let i=0; i<arrayNums.length; i++) {
        for(let j=0; j<arrayNums.length - 1; j++) {
        if (arrayNums[j] > arrayNums[j+1]) {
            temporal = arrayNums[j];
            arrayNums[j] = arrayNums[j+1];
            arrayNums[j+1] = temporal;
        }
        }
    }
    console.log(`Orden de < a > : ${arrayNums}`);
    console.log(`Orden de > a < : ${arrayNums.reverse()}`);
}

