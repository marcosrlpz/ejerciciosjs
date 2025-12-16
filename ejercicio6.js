for (let i = 0; i <= 9; i++) {
    console.log("1.1 Número:", i);
}

console.log("\n1.2 Números pares:");
for (let i = 0; i <= 9; i++) {
    if (i % 2 === 0) {
        console.log("Par:", i);
    }
}
console.log("\n1.3 Contando ovejas:");
for (let i = 1; i <= 10; i++) {
    if (i === 10) {
        console.log('Dormido!');
    } else {
        console.log('Intentando dormir 🐑');
    }
}
