export function guardarEnStorage(clave, valor) {
  localStorage.setItem(clave, JSON.stringify(valor))
}

export function obtenerDeStorage(clave) {
  const valor = localStorage.getItem(clave)
  return valor ? JSON.parse(valor) : null
}

export function eliminarDeStorage(clave) {
  localStorage.removeItem(clave)
}
