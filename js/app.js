import { render, filtroSelect } from "./dom.js";
import { depositar, retirar } from "./events.js";
import { obtenerMovimientos } from "./api.js";
import { movimientos, actualizarSaldo, cargarDatos } from "./data.js";

const btnDepositar = document.querySelector("#depositar");
const btnRetirar = document.querySelector("#retirar");

btnDepositar.addEventListener("click", depositar);
btnRetirar.addEventListener("click", retirar);
filtroSelect.addEventListener("change", render);


async function init() {
    cargarDatos();


    if (movimientos.length === 0) {
    const data = await obtenerMovimientos();

    movimientos.push(...data);

    const total = data.reduce((acc, mov) => {
        return mov.tipo === "Depósito"
        ? acc + mov.monto
        : acc - mov.monto;
    }, 0);

    actualizarSaldo(total);
    }

    render();
}

init();