import { saldo, movimientos, actualizarSaldo, guardarDatos } from "./data.js";
import { inputMonto, render } from "./dom.js";

export function depositar() {
    const monto = Number(inputMonto.value);

    if (monto <= 0) {
    alert("Monto inválido");
    return;
    }

    actualizarSaldo(saldo + monto);

    movimientos.push({
    tipo: "Depósito",
    monto,
    });

    guardarDatos();

    inputMonto.value = "";
    render();
}

export function retirar() {
    const monto = Number(inputMonto.value);

    if (monto <= 0) {
    alert("Monto inválido");
    return;
    }

    if (monto > saldo) {
    alert("Saldo insuficiente");
    return;
    }

    actualizarSaldo(saldo - monto);

    movimientos.push({
    tipo: "Retiro",
    monto,
    });

    guardarDatos();

    inputMonto.value = "";
    render();
}