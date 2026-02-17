document.getElementById('calcular').addEventListener('click', () => {

    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);

    // Validar campos
    if (isNaN(peso) || isNaN(altura)) {
        alert('Por favor completa todos los campos');
        return;
    }

    if (peso <= 0 || altura <= 0) {
        alert('Los valores deben ser mayores a cero');
        return;
    }

    // Calcular IMC directamente en el navegador
    const imc = peso / (altura * altura);

    // Determinar categoría
    let categoria = '';
    let color = '';

    if (imc < 18.5) {
        categoria = 'Bajo peso';
        color = '#ffc107';
    } else if (imc < 25) {
        categoria = 'Peso normal';
        color = '#28a745';
    } else if (imc < 30) {
        categoria = 'Sobrepeso';
        color = '#fd7e14';
    } else {
        categoria = 'Obesidad';
        color = '#dc3545';
    }

    // Mostrar resultado
    document.getElementById('resultado').textContent = imc.toFixed(1);

    const categoriaDiv = document.getElementById('categoria');
    categoriaDiv.textContent = `Categoría: ${categoria}`;
    categoriaDiv.style.color = color;
    categoriaDiv.classList.add('show');

});


document.getElementById('limpiar').addEventListener('click', () => {

    document.getElementById('peso').value = '';
    document.getElementById('altura').value = '';

    document.getElementById('resultado').textContent = '---';

    const categoriaDiv = document.getElementById('categoria');
    categoriaDiv.textContent = '';
    categoriaDiv.style.color = '#333';
    categoriaDiv.classList.remove('show');

});
