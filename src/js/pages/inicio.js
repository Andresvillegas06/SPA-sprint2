export function renderInicioPage() {
  return `
    <main class="container flex-grow-1 d-flex align-items-center justify-content-center">
      <div class="card shadow-sm text-center p-4" style="max-width: 400px;">
        <div class="card-body">
          <i class="bi bi-check-circle-fill text-success fs-1"></i>
          <h1 class="card-title mt-3">Bienvenido</h1>
          <p class="card-text text-muted">
            Inicia sesión o regístrate para continuar.
          </p>
        </div>
      </div>
    </main>
  `
}
