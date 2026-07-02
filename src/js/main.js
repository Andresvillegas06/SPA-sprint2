import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import '../css/main.css'

import { renderNavbar, activarEventosNavbar } from './components/layout/navbar.js'
import { renderInicioPage } from './pages/inicio.js'
import { renderRegistroPage, activarEventosRegistro } from './pages/registro.js'
import { renderLoginPage, activarEventosLogin } from './pages/login.js'
import { renderPerfilPage, activarEventosPerfil } from './pages/perfil.js'

const app = document.querySelector('#app')

function renderPagina() {
  const ruta = window.location.hash || '#/'

  let contenido = ''
  let activarEventos = () => {}

  switch (ruta) {
    case '#/registro':
      contenido = renderRegistroPage()
      activarEventos = activarEventosRegistro
      break
    case '#/login':
      contenido = renderLoginPage()
      activarEventos = activarEventosLogin
      break
    case '#/perfil':
      contenido = renderPerfilPage()
      activarEventos = activarEventosPerfil
      break
    default:
      contenido = renderInicioPage()
  }

  app.innerHTML = renderNavbar() + contenido
  activarEventosNavbar()
  activarEventos()
}

window.addEventListener('hashchange', renderPagina)

renderPagina()
