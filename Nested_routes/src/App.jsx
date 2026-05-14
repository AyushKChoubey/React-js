import { Outlet, NavLink } from 'react-router-dom'
import './App.css'

export default function App() {
  return (
    <>
      <header className="app-header">
        <nav>
          <NavLink to="/" end className={({isActive})=> isActive? 'nav-link active' : 'nav-link'}>Home</NavLink>
          <NavLink to="/about" className={({isActive})=> isActive? 'nav-link active' : 'nav-link'}>About</NavLink>
          <NavLink to="/users" className={({isActive})=> isActive? 'nav-link active' : 'nav-link'}>Users</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}
