import { saldo, movimientos, actualizarSaldo, guardarDatos } from "./data.js";
import { inputMonto, render } from "./dom.js";

function notificar(mensaje, tipo = "error") {
    Toastify({
    text: mensaje,
    duration: 3000,
    gravity: "top",
    position: "right",
    style: {
        background: tipo === "error" ? "#ef4444" : "#22c55e",
    },
    }).showToast();
}

export function depositar() {
    const monto = Number(inputMonto.value);

    if (monto <= 0) {
    notificar("Monto inválido");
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

    notificar("Depósito realizado", "ok");
}

export function retirar() {
    const monto = Number(inputMonto.value);

    if (monto <= 0) {
    notificar("Monto inválido");
    return;
    }

    if (monto > saldo) {
    notificar("Saldo insuficiente");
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

    notificar("Retiro realizado", "ok");
}