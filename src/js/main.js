import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import '../css/main.css'

document.querySelector('#app').innerHTML = `
  <nav class="navbar navbar-dark bg-dark">
    <div class="container">
      <span class="navbar-brand mb-0 h1">
        <i class="bi bi-rocket-takeoff"></i>
        Mi Aplicación SPA
      </span>
    </div>
  </nav>

  <main class="container flex-grow-1 d-flex align-items-center justify-content-center">
    <div class="card shadow-sm text-center p-4" style="max-width: 400px;">
      <div class="card-body">
        <i class="bi bi-check-circle-fill text-success fs-1"></i>
        <h1 class="card-title mt-3">Proyecto base listo</h1>
        <p class="card-text text-muted">
          Estructura inicial de la SPA con Vite y Bootstrap 5.3.
        </p>
      </div>
    </div>
  </main>
`
