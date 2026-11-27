export async function guardarDato(clave, dato) {
  localStorage.setItem(clave, JSON.stringify(dato));
}

export async function obtenerDato(clave) {
  const dato = localStorage.getItem(clave);
  return dato === null ? null : JSON.parse(dato);
}

export async function eliminarDato(clave) {
  localStorage.removeItem(clave);
}
