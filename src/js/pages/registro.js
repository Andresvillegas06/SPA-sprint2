import { registrarUsuario } from '../api/auth.api.js'

export function renderRegistroPage() {
  return `
    <main class="container flex-grow-1 d-flex align-items-center justify-content-center">
      <div class="card shadow-sm p-4" style="max-width: 400px; width: 100%;">
        <h1 class="h4 mb-3 text-center">Crear cuenta</h1>
        <div id="mensaje-error" class="alert alert-danger d-none"></div>
        <form id="form-registro">
          <div class="mb-3">
            <label class="form-label">Nombre</label>
            <input type="text" class="form-control" id="nombre" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Correo electrónico</label>
            <input type="email" class="form-control" id="email" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Contraseña</label>
            <input type="password" class="form-control" id="password" required>
          </div>
          <button type="submit" class="btn btn-primary w-100">Registrarme</button>
        </form>
        <p class="text-center mt-3 mb-0">
          ¿Ya tienes cuenta? <a href="#/login">Inicia sesión</a>
        </p>
      </div>
    </main>
  `
}

export function activarEventosRegistro() {
  const form = document.querySelector('#form-registro')
  const mensajeError = document.querySelector('#mensaje-error')

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault()
    mensajeError.classList.add('d-none')

    const nombre = document.querySelector('#nombre').value
    const email = document.querySelector('#email').value
    const password = document.querySelector('#password').value

    try {
      await registrarUsuario({ nombre, email, password })
      window.location.hash = '#/login'
    } catch (error) {
      mensajeError.textContent = error.message
      mensajeError.classList.remove('d-none')
    }
  })
}
