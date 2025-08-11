import { Link, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const location = useLocation();
  
  return (
    <nav className="navbar">
      <Link to="/" className={`nav-pill ${location.pathname === '/' ? 'active' : ''}`}>
        Inicio
      </Link>
      <Link to="/general" className={`nav-pill ${location.pathname === '/general' ? 'active' : ''}`}>
        Info General
      </Link>
      <Link to="/videos" className={`nav-pill ${location.pathname === '/videos' ? 'active' : ''}`}>
        Videos
      </Link>
      <Link to="/images" className={`nav-pill ${location.pathname === '/images' ? 'active' : ''}`}>
        Imágenes
      </Link>
      <Link to="/pruebas" className={`nav-pill ${location.pathname === '/pruebas' ? 'active' : ''}`}>
        Pruebas
      </Link>
    </nav>
  );
};

export default Navbar;