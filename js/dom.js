import { saldo, movimientos } from "./data.js";

export const saldoHTML = document.querySelector("#saldo");
export const inputMonto = document.querySelector("#monto");
export const listaMovimientos = document.querySelector("#movimientos");
export const filtroSelect = document.querySelector("#filtro");

export function render() {
    saldoHTML.textContent = saldo;

    listaMovimientos.innerHTML = "";

    let lista = [...movimientos];


    if (filtroSelect.value === "Deposito") {
    lista = lista.filter(m => m.tipo === "Depósito");
    }

    if (filtroSelect.value === "Retiro") {
    lista = lista.filter(m => m.tipo === "Retiro");
    }

    lista.sort((a, b) => b.monto - a.monto);

    lista.forEach((mov) => {
    const li = document.createElement("li");
    li.textContent = `${mov.tipo}: $${mov.monto}`;

if (mov.tipo === "Depósito") {
    li.style.borderLeft = "5px solid #22c55e";
}

if (mov.tipo === "Retiro") {
    li.style.borderLeft = "5px solid #ef4444";
}
    listaMovimientos.appendChild(li);
    });
}