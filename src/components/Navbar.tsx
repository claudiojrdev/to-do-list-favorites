
import {Link} from 'react-router-dom';



export function NavBar() {
    return (
        <nav className='navbar'>
            <div className="navbar-logo">
              <Link to="/">Home</Link>
            </div>
            <ul>
                <li><Link to="/favorites">Favoritos</Link></li>
                <li><Link to="/">Home</Link></li>
            </ul>
        </nav>
    )
}
