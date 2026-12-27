import { Link, NavLink } from 'react-router-dom'
import logo from '../../assets/bikcraft.svg'
import './menu.css'

const routes = {sobre: 'Sobre', produtos: 'Produtos', portfolio: 'Portfólio', contato: 'Contato'}

export default function Menu() {
  return (
    <header className="Header">
      <div className="container">
        <Link to="/" aria-label="Início da Bikcraft"><img src={logo} alt="Bikcraft" /></Link>
        <nav className="Header_Menu" aria-label="Principal">
          <ul>
            {Object.entries(routes).map(([path, title]) => (
              <li key={path}><NavLink className="Link" to={'/' + path}>{title}</NavLink></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
