import { http } from './http.js'

export function registrarUsuario(datos) {
  return http('/usuarios/registro', {
    method: 'POST',
    body: JSON.stringify(datos),
  })
}

export function iniciarSesion(credenciales) {
  return http('/usuarios/login', {
    method: 'POST',
    body: JSON.stringify(credenciales),
  })
}

export function obtenerPerfil() {
  return http('/usuarios/perfil', {
    method: 'GET',
  })
}

export function actualizarPerfil(datos) {
  return http('/usuarios/perfil', {
    method: 'PATCH',
    body: JSON.stringify(datos),
  })
}
