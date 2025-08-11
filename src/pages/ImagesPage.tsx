import {
  Settings,
  Zap,
  Sparkles,
  RefreshCcw,
  CheckCircle,
  TrendingUp,
} from 'lucide-react';
import '../styles/App.css';
import '../styles/Pages.css';

const ImagesPage = () => {
  return (
    <div className="page-container">
      <h1 className="title">Generación de Imágenes en Opal</h1>
      <p className="description">
        Opal ofrece una capacidad avanzada para la generación de imágenes orientadas
        a contenido de marketing en plataformas como LinkedIn, Instagram y Twitter.
        Esta funcionalidad se basa en la inteligencia artificial para analizar
        información del producto y generar imágenes visualmente atractivas y
        relevantes.
      </p>

      <section className="content-section">
        <h2 className="subtitle">
          <Settings className="inline-icon" /> Proceso Actual y Optimización
        </h2>
        <div className="card-grid">
          <div className="card">
            <h3 className="card-title">Entrada del Proceso</h3>
            <p className="card-text">
              Actualmente, el proceso se prueba al proporcionar el tema del producto
              y un enlace del mismo. Esto permite a Opal generar un análisis y
              posteriormente crear una imagen orientada que complementa el contenido.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">Creación de Prompts Efectivos</h3>
            <p className="card-text">
              La clave para resultados óptimos reside en la formulación de prompts
              claros y detallados. Un prompt bien elaborado guía a la IA para
              generar imágenes de alta calidad y relevancia.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">Mejora de la Calidad</h3>
            <p className="card-text">
              Para una calidad superior, fluidez visual y mayor coherencia, es
              crucial cambiar del modelo "Gemini 2.0 Flash: Image Generator" a
              **Imagen 4**, ya que este modelo produce resultados mucho más
              profesionales.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="subtitle">
          <Zap className="inline-icon" /> Consideraciones para Marketing y Diseño
        </h2>
        <div className="card-grid">
          <div className="card">
            <h3 className="card-title">Coherencia de Marca</h3>
            <p className="card-text">
              Asegúrate de que las imágenes mantengan la identidad visual. Incluye
              pautas sobre estilo visual, colores corporativos y fuentes en los
              prompts.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">Adaptabilidad</h3>
            <p className="card-text">
              Adapta las imágenes para cada plataforma (LinkedIn, Instagram, Twitter)
              considerando la relación de aspecto, el tamaño y la estética de la
              plataforma.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">Enfoque en Usabilidad</h3>
            <p className="card-text">
              Para interfaces de usuario, las imágenes generadas pueden servir como
              maquetas o "placeholders" visuales que se refinarán en el futuro.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="subtitle">
          <Sparkles className="inline-icon" /> Beneficios para los Diseñadores
        </h2>
        <div className="feature-list">
          <div className="feature-item">
            <span className="feature-icon">
              <CheckCircle size={20} className="inline-icon" />
            </span>
            <p>
              <strong>Flujo de Trabajo Acelerado:</strong> La IA genera rápidamente
              múltiples versiones para analizar y refinar.
            </p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">
              <RefreshCcw size={20} className="inline-icon" />
            </span>
            <p>
              <strong>Iteración y Refinamiento:</strong> Se puede utilizar Opal para
              generar una base rápida para el refinamiento humano.
            </p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">
              <TrendingUp size={20} className="inline-icon" />
            </span>
            <p>
              <strong>Acceso a la API:</strong> Para un control más granular, los
              diseñadores pueden interactuar directamente con la API de Imagen a
              través de los nodos de Opal.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ImagesPage;
