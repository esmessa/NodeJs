// Estado de la aplicación
let tipoCambio = 17.10; // Valor inicial editable
let modo = 'MXN_USD'; // MXN_USD o USD_MXN

// Elementos del DOM
const cantidadInput = document.getElementById('cantidad');
const resultadoDiv = document.getElementById('resultado');
const labelCantidad = document.getElementById('labelCantidad');
const labelResultado = document.getElementById('labelResultado');
const tipoCambioDisplay = document.getElementById('tipoCambioDisplay');
const tipoCambioValor = document.getElementById('tipoCambioValor');
const tabMXN = document.getElementById('tabMXN');
const tabUSD = document.getElementById('tabUSD');


// Mostrar tipo de cambio
function actualizarDisplayTipoCambio() {
    tipoCambioDisplay.textContent = `Tipo de cambio: $${tipoCambio.toFixed(2)} MXN/USD`;
    tipoCambioValor.textContent = tipoCambio.toFixed(2);
}


// Cambiar modo MXN → USD
tabMXN.addEventListener('click', () => {
    modo = 'MXN_USD';
    tabMXN.classList.add('active');
    tabUSD.classList.remove('active');
    labelCantidad.textContent = 'Cantidad en Pesos Mexicanos';
    labelResultado.textContent = 'Dólares';
    limpiarCampos();
});


// Cambiar modo USD → MXN
tabUSD.addEventListener('click', () => {
    modo = 'USD_MXN';
    tabUSD.classList.add('active');
    tabMXN.classList.remove('active');
    labelCantidad.textContent = 'Cantidad en Dólares';
    labelResultado.textContent = 'Pesos Mexicanos';
    limpiarCampos();
});


// Limpiar campos
function limpiarCampos() {
    cantidadInput.value = '';
    resultadoDiv.textContent = '---';
}


// Convertir moneda (AHORA SIN FETCH)
document.getElementById('convertir').addEventListener('click', () => {

    const cantidad = parseFloat(cantidadInput.value);

    if (isNaN(cantidad)) {
        alert('Por favor ingresa una cantidad');
        return;
    }

    if (cantidad <= 0) {
        alert('La cantidad debe ser mayor a cero');
        return;
    }

    let resultado;

    if (modo === 'MXN_USD') {
        resultado = cantidad / tipoCambio;
    } else {
        resultado = cantidad * tipoCambio;
    }

    resultadoDiv.textContent = resultado.toFixed(2);
});


// Botón limpiar
document.getElementById('limpiar').addEventListener('click', limpiarCampos);


// Cambiar tipo de cambio manualmente
document.getElementById('actualizarTipoCambio').addEventListener('click', () => {

    const nuevoTipoCambio = prompt(
        'Ingresa el nuevo tipo de cambio (MXN/USD):',
        tipoCambio
    );

    if (nuevoTipoCambio !== null) {
        const tc = parseFloat(nuevoTipoCambio);

        if (!isNaN(tc) && tc > 0) {
            tipoCambio = tc;
            actualizarDisplayTipoCambio();
            limpiarCampos();
        } else {
            alert('Por favor ingresa un valor válido');
        }
    }
});


// Inicializar display
actualizarDisplayTipoCambio();
