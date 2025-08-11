import { useState, type JSX } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Wand2,
  Settings2,
  Zap,
  Info
} from 'lucide-react';
// Asegúrate de que esta ruta sea correcta para tu proyecto
import '../styles/App.css';

// Define una interfaz para asegurar que los objetos de las diapositivas
// tengan una estructura consistente y sean de tipo seguro.
interface Slide {
  id: number;
  title: string;
  icon: JSX.Element;
  content: JSX.Element;
}

// El componente principal de la página de inicio
const HomePage = () => {
  // Estado para controlar la diapositiva actual
  const [currentSlide, setCurrentSlide] = useState(0);

  // Array de objetos para cada diapositiva
  const slides: Slide[] = [
    {
      id: 1,
      title: "Google Opal: Un Constructor de Apps de IA",
      icon: <Wand2 size={48} className="icon" />,
      content: (
        <>
          <h1 className="title">Google Opal</h1>
          <p className="description">
            Una plataforma de Google Labs para construir, editar y compartir mini-aplicaciones de IA sin código, orientada a desarrolladores.
          </p>
        </>
      ),
    },
    {
      id: 2,
      title: "Funcionalidades Clave",
      icon: <Settings2 size={48} className="icon" />,
      content: (
        <>
          <h2 className="subtitle">Funcionalidades Clave</h2>
          <ul className="feature-list">
            <li className="feature-item">
              <span className="feature-icon">⚡️</span>
              <p>
                <strong>Generación de Contenido:</strong> Utiliza modelos de IA avanzados como Gemini para generar texto e imágenes a partir de prompts.
              </p>
            </li>
            <li className="feature-item">
              <span className="feature-icon">🎨</span>
              <p>
                <strong>Creación de Workflows:</strong> Encadena múltiples modelos de IA para automatizar tareas complejas en una interfaz visual.
              </p>
            </li>
            <li className="feature-item">
              <span className="feature-icon">🖥️</span>
              <p>
                <strong>Generación de UI:</strong> Crea interfaces de usuario sencillas y funcionales para cada workflow, facilitando la interacción con la IA.
              </p>
            </li>
            <li className="feature-item">
              <span className="feature-icon">🌐</span>
              <p>
                <strong>Integración Nativa:</strong> Acceso directo a otras herramientas de Google, como la Búsqueda de Google y modelos de imagen.
              </p>
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 3,
      title: "Flujos de Trabajo de Ejemplo",
      icon: <Zap size={48} className="icon" />,
      content: (
        <>
          <h2 className="subtitle">Flujos de Trabajo de Ejemplo</h2>
          <p className="description">
            Crea aplicaciones específicas describiendo lo que necesitas en lenguaje natural.
          </p>
          <div className="card-grid">
            <div className="card">
              <h3 className="card-title">Generador de Imágenes para Blog</h3>
              <p className="card-text">
                Instrucción: "Crea una app que genere una imagen con una pancarta de texto para una publicación de blog."
              </p>
            </div>
            <div className="card">
              <h3 className="card-title">Guion para Video Corto</h3>
              <p className="card-text">
                Instrucción: "Investiga una tendencia actual de IA y genera un guion para un video corto."
              </p>
            </div>
            <div className="card">
              <h3 className="card-title">Asistente de Marketing</h3>
              <p className="card-text">
                Instrucción: "Crea una app que investigue un producto y genere texto de marketing y descripciones de video."
              </p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: 4,
      title: "Limitaciones Actuales",
      icon: <Info size={48} className="icon" />,
      content: (
        <>
          <h2 className="subtitle">Limitaciones de Google Opal</h2>
          <ul className="feature-list">
            <li className="feature-item">
              <span className="feature-icon">⚠️</span>
              <p>
                <strong>Fase Experimental:</strong> Es un producto de Google Labs, no una herramienta final.
              </p>
            </li>
            <li className="feature-item">
              <span className="feature-icon">📍</span>
              <p>
                <strong>Acceso Limitado:</strong> Principalmente disponible en los Estados Unidos.
              </p>
            </li>
            <li className="feature-item">
              <span className="feature-icon">🧪</span>
              <p>
                <strong>Uso Específico:</strong> Ideal para prototipos, no para aplicaciones complejas a gran escala.
              </p>
            </li>
          </ul>
        </>
      ),
    },
  ];

  // Funciones para manejar la navegación entre diapositivas
  const handleNext = () => {
    setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className="app-container">
      <div className="presentation-container">
        <div className="presentation-content">
          {slides[currentSlide].icon}
          {slides[currentSlide].content}
        </div>
        <div className="navigation-controls">
          <button
            onClick={handlePrev}
            disabled={currentSlide === 0}
            className="nav-button"
          >
            <ArrowLeft size={20} />
            <span className="nav-text">Anterior</span>
          </button>
          <div className="slide-counter">
            {currentSlide + 1} / {slides.length}
          </div>
          <button
            onClick={handleNext}
            disabled={currentSlide === slides.length - 1}
            className="nav-button"
          >
            <span className="nav-text">Siguiente</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>      
    </div>
  );
};

export default HomePage;
