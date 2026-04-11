export let saldo = 0;

export let movimientos = [];

export function actualizarSaldo(nuevoSaldo) {
    saldo = nuevoSaldo;
}


export function guardarDatos() {
    localStorage.setItem("saldo", JSON.stringify(saldo));
    localStorage.setItem("movimientos", JSON.stringify(movimientos));
}


export function cargarDatos() {
    const saldoGuardado = JSON.parse(localStorage.getItem("saldo"));
    const movimientosGuardados = JSON.parse(localStorage.getItem("movimientos"));

    if (saldoGuardado !== null) saldo = saldoGuardado;
    if (movimientosGuardados !== null) movimientos = movimientosGuardados;
}