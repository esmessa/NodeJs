document.getElementById('btnCalcular').addEventListener('click', () => {

    const nombre = document.getElementById('nombre').value.trim();
    const unidad1 = parseFloat(document.getElementById('unidad1').value);
    const unidad2 = parseFloat(document.getElementById('unidad2').value);
    const unidad3 = parseFloat(document.getElementById('unidad3').value);

    // Validar campos vacíos
    if (!nombre || isNaN(unidad1) || isNaN(unidad2) || isNaN(unidad3)) {
        alert('Por favor completa todos los campos correctamente');
        return;
    }

    // Calcular promedio directamente en el navegador
    const promedio = (unidad1 + unidad2 + unidad3) / 3;
    const estatus = promedio >= 6 ? "Aprobado" : "Reprobado";

    // Mostrar resultados
    document.getElementById('promedio').textContent = promedio.toFixed(2);
    document.getElementById('estatus').textContent = estatus;

});


document.getElementById('btnReset').addEventListener('click', () => {

    document.getElementById('nombre').value = '';
    document.getElementById('unidad1').value = '';
    document.getElementById('unidad2').value = '';
    document.getElementById('unidad3').value = '';

    document.getElementById('promedio').textContent = '-';
    document.getElementById('estatus').textContent = '-';

});
