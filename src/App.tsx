import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import './styles/App.css';

const GeneralInfo = lazy(() => import('./pages/GeneralInfo'));
const VideosPage = lazy(() => import('./pages/VideosPage'));
const ImagesPage = lazy(() => import('./pages/ImagesPage'));
const PruebasPage = lazy(() => import('./pages/PruebasPage'));

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Suspense fallback={<div className="loading">Cargando...</div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/general" element={<GeneralInfo />} />
            <Route path="/videos" element={<VideosPage />} />
            <Route path="/images" element={<ImagesPage />} />
            <Route path="/pruebas" element={<PruebasPage />} />
          </Routes>
        </Suspense>
        <footer className="footer">
          Hecho por <span className="name-text">Luiger</span> 
          Alias el <span className="electric-text">XenoP</span>
        </footer>
      </div>
    </Router>
  );
};

export default App;