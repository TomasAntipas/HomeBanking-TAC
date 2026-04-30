export async function obtenerMovimientos() {
  try {
    const res = await fetch("./data/movimientos.json");
    const data = await res.json();
    return data;
  } catch (error) {
    Toastify({
      text: "Error al cargar datos",
      duration: 3000,
      style: { background: "#ef4444" },
    }).showToast();

    return [];
  }
}