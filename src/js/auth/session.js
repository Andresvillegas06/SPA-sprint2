import { guardarEnStorage, obtenerDeStorage, eliminarDeStorage } from '../utils/storage.js'

const CLAVE_TOKEN = 'token'
const CLAVE_USUARIO = 'usuario'

export function guardarSesion(token, usuario) {
  guardarEnStorage(CLAVE_TOKEN, token)
  guardarEnStorage(CLAVE_USUARIO, usuario)
}

export function obtenerToken() {
  return obtenerDeStorage(CLAVE_TOKEN)
}

export function obtenerUsuario() {
  return obtenerDeStorage(CLAVE_USUARIO)
}

export function estaAutenticado() {
  return obtenerToken() !== null
}

export function cerrarSesion() {
  eliminarDeStorage(CLAVE_TOKEN)
  eliminarDeStorage(CLAVE_USUARIO)
}
