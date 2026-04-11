export async function obtenerMovimientos() {
    try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
    const data = await res.json();

    return data.map((item, index) => ({
        tipo: index % 2 === 0 ? "Depósito" : "Retiro",
      monto: (index + 1) * 1000,
    }));
    } catch (error) {
    console.error("Error al traer datos", error);
    return [];
    }
}