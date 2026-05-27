const btnCalcular = document.getElementById('calcular');
const Nota1 = document.getElementById('nota1');
const Nota2 = document.getElementById('nota2');
const Nota3 = document.getElementById('nota3');
const resultado = document.getElementById('resultado');

btnCalcular.addEventListener('click', () => {
    const n1 = parseFloat(Nota1.value);
    const n2 = parseFloat(Nota2.value);
    const n3 = parseFloat(Nota3.value);

    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        const mensajeError = 'Por favor, ingresa numeros validos en las tres notas.';
        alert(mensajeError);
        return;
    }

    const promedio = (n1 + n2 + n3) / 3;
    let mensaje = `El promedio es: ${promedio.toFixed(2)}`;

    if (promedio > 70 && promedio <= 100) {
        mensaje += '\nAprobado';
    } else {
        mensaje += '\nReprobado';
    }

    alert(mensaje);
    Nota1.value = '';
    Nota2.value = '';
    Nota3.value = '';
});
