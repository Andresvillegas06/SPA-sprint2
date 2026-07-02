import { iniciarSesion } from '../api/auth.api.js'
import { guardarSesion } from '../auth/session.js'

export function renderLoginPage() {
  return `
    <main class="container flex-grow-1 d-flex align-items-center justify-content-center">
      <div class="card shadow-sm p-4" style="max-width: 400px; width: 100%;">
        <h1 class="h4 mb-3 text-center">Iniciar sesión</h1>
        <div id="mensaje-error" class="alert alert-danger d-none"></div>
        <form id="form-login">
          <div class="mb-3">
            <label class="form-label">Correo electrónico</label>
            <input type="email" class="form-control" id="email" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Contraseña</label>
            <input type="password" class="form-control" id="password" required>
          </div>
          <button type="submit" class="btn btn-primary w-100">Ingresar</button>
        </form>
        <p class="text-center mt-3 mb-0">
          ¿No tienes cuenta? <a href="#/registro">Regístrate</a>
        </p>
      </div>
    </main>
  `
}

export function activarEventosLogin() {
  const form = document.querySelector('#form-login')
  const mensajeError = document.querySelector('#mensaje-error')

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault()
    mensajeError.classList.add('d-none')

    const email = document.querySelector('#email').value
    const password = document.querySelector('#password').value

    try {
      const respuesta = await iniciarSesion({ email, password })
      guardarSesion(respuesta.token, respuesta.usuario)
      window.location.hash = '#/perfil'
    } catch (error) {
      mensajeError.textContent = error.message
      mensajeError.classList.remove('d-none')
    }
  })
}
