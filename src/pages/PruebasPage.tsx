import {
  PlayCircle,
  ExternalLink,
  BookOpen,
  Target,
  ListChecks,
  Star,
  Code,
  FileText,
  Image,
} from 'lucide-react';
import '../styles/App.css';
import '../styles/Pages.css';
// Asegúrate de que los archivos estén en la carpeta src/assets
import videoFlutter from '../assets/Video_Flutter.mp4';
import videoManual from '../assets/Video_ManualC.mp4';
import manualImage1 from '../assets/Manual_1.png';
import manualImage2 from '../assets/Manual_2.png';
import actaEntregaImage from '../assets/Acta_de_Entrega.jpeg';
import actaEntregaImage2 from '../assets/Acta_de_Entrega_2.jpeg';
import extraImage1 from '../assets/Imagen_Extra_1.png'; // Nueva imagen
import extraImage2 from '../assets/Imagen_Extra_2.png'; // Nueva imagen

const PruebasPage = () => {
  const handleRedirect = () => {
    window.open('https://flutter.dev/', '_blank');
  };

  return (
    <div className="page-container">
      <h1 className="title">Pruebas con Opal</h1>

      <section className="content-section">
        <h2 className="subtitle">
          <PlayCircle className="inline-icon" /> Video Promocional de Flutter
        </h2>
        <div className="card-grid">
          <div className="card">
            <h3 className="card-title">Video Generado</h3>
            <div className="video-container">
              <video controls className="responsive-video">
                <source src={videoFlutter} type="video/mp4" />
                Tu navegador no soporta la etiqueta de video.
              </video>
            </div>
          </div>
          <div className="card">
            <h3 className="card-title">Análisis de la Prueba</h3>
            <p className="card-text">
              El video promocional de Flutter fue generado usando las capacidades de Opal para ensamblar contenido visual y auditivo a partir de un prompt. La herramienta demostró ser eficiente para crear una primera versión de un video de marketing. Es ideal para campañas que requieren contenido rápido y visualmente atractivo.
            </p>
            <button onClick={handleRedirect} className="redirect-button">
              Ir a la Página de Flutter
              <ExternalLink size={16} className="ml-2" />
            </button>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="subtitle">
          <BookOpen className="inline-icon" /> Video Promocional - App Manual de Contrataciones
        </h2>
        <div className="card-grid mb-4">
          <div className="card">
            <h3 className="card-title">Video Explicativo</h3>
            <div className="video-container">
              <video controls className="responsive-video">
                <source src={videoManual} type="video/mp4" />
                Tu navegador no soporta la etiqueta de video.
              </video>
            </div>
          </div>
          <div className="card">
            <h3 className="card-title">Análisis y Diseño</h3>
            <p className="card-text">
              El video promocional de la "App Manual de Contrataciones" fue diseñado para destacar la eficiencia y la claridad de la herramienta. Utiliza una combinación de capturas de pantalla y animaciones para guiar al usuario a través del proceso de uso. Se enfatizó en la simplicidad de la interfaz y la utilidad de la aplicación para gestionar contrataciones de manera ágil.
            </p>
            <div className="image-grid">
              <img src={manualImage1} alt="Manual de Contrataciones - Vista 1" className="responsive-image" />
              <img src={manualImage2} alt="Manual de Contrataciones - Vista 2" className="responsive-image" />
            </div>
          </div>
        </div>
        
        <h3 className="subtitle mt-8">Acerca del Proyecto</h3>
        <div className="card-grid">
          <div className="card">
            <h4 className="card-title">
              <Target className="inline-icon" /> Propósito Principal
            </h4>
            <p className="card-text">
              "Manual de Contrataciones" es una aplicación móvil diseñada para Android, cuyo objetivo principal es facilitar la venta y el acceso a manuales de contrataciones en formato de formularios. Simplifica la gestión de documentos y procesos para usuarios individuales y profesionales.
            </p>
          </div>
          <div className="card">
            <h4 className="card-title">
              <ListChecks className="inline-icon" /> Características Clave
            </h4>
            <ul className="list-disc ml-5 card-text">
              <li>Sistema completo de <strong>Login</strong>, <strong>Registro</strong> y <strong>Recuperación de Contraseña</strong>.</li>
              <li>Acceso a <strong>formularios de manuales</strong> en versiones <strong>Express (Gratis)</strong> y <strong>Pro (Pago)</strong>.</li>
              <li>Interfaz de <strong>Soporte</strong> integrada con preguntas y respuestas frecuentes.</li>
              <li>Manejo de <strong>Roles</strong> diferenciados para usuarios gratuitos y de pago.</li>
              <li>Para usuarios Pro, una innovadora interfaz de <strong>"Asistente IA"</strong>.</li>
            </ul>
          </div>
          <div className="card">
            <h4 className="card-title">
              <Star className="inline-icon" /> Beneficios Clave
            </h4>
            <ul className="list-disc ml-5 card-text">
              <li><strong>Acceso Inmediato:</strong> Obtén formularios esenciales en tu móvil.</li>
              <li><strong>Soporte Inteligente:</strong> Resuelve tus dudas al instante con el asistente de IA.</li>
              <li><strong>Optimización de Procesos:</strong> Agiliza tus gestiones de contratación.</li>
            </ul>
          </div>
          <div className="card">
            <h4 className="card-title">
              <Code className="inline-icon" /> Tecnología Clave
            </h4>
            <ul className="list-disc ml-5 card-text">
              <li><strong>Frontend:</strong> Desarrollado con <strong>React Native</strong> y <strong>Expo</strong>.</li>
              <li><strong>Backend:</strong> Construido con <strong>Node.js</strong> y <strong>Express</strong>.</li>
              <li><strong>Base de Datos:</strong> Utiliza <strong>Google Sheet</strong> para una gestión de datos flexible.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="subtitle">
          <FileText className="inline-icon" /> Acta de Entrega
        </h2>
        <div className="card-grid">
          <div className="card">
            <h3 className="card-title">Un Pilar de la Gestión Pública en Venezuela</h3>
            <p className="card-text">
              La gestión pública transparente y eficiente es un pilar fundamental de la Administración Pública. En Venezuela, un instrumento clave para garantizarla es el <strong>Acta de Entrega</strong>. �🇪
              <br /><br />
              Este documento, regulado por la Contraloría General de la República (Gaceta Oficial N° 39.229) y respaldado por la Constitución (Art. 141) y la Ley Orgánica de la CGR (Arts. 51, 52, 53), es esencial para formalizar el traspaso de responsabilidades, bienes y recursos cuando un servidor público cesa en sus funciones. Su objetivo es claro: delimitar responsabilidades y asegurar la continuidad de la gestión. 📊
            </p>
            <h4 className="card-title">Datos clave sobre el Acta de Entrega:</h4>
            <ul className="list-disc ml-5 card-text">
              <li><strong>Obligatoriedad:</strong> Todo servidor que administre fondos o bienes públicos debe realizarla.</li>
              <li><strong>Plazo Estricto:</strong> Debe elaborarse en un máximo de <strong>3 días hábiles</strong> tras la toma de posesión del nuevo funcionario. ⏰</li>
              <li><strong>Contenido Crucial:</strong> Incluye estados financieros, inventarios detallados de bienes, relación de personal y situación de expedientes en trámite, entre otros anexos vitales. 📝</li>
              <li><strong>Verificación y Observación:</strong> La Unidad de Auditoría Interna juega un rol vital en su verificación. El funcionario entrante tiene hasta <strong>120 días hábiles</strong> para reportar cualquier anomalía al órgano de control fiscal competente. 🔎</li>
              <li><strong>Riesgos de Incumplimiento:</strong> La omisión o el manejo errático de este procedimiento puede acarrear severas responsabilidades administrativas y legales. ⚠️</li>
            </ul>
            <p className="card-text mt-4">
              Sabemos que el proceso de elaboración puede ser complejo y demandante, pero la tecnología está aquí para simplificarlo. La <strong>App Universitas Legal para Actas de Entrega</strong> es la solución definitiva. ✅
            </p>
            <h4 className="card-title">Beneficios de nuestra App:</h4>
            <ul className="list-disc ml-5 card-text">
              <li><strong>Creación Rápida:</strong> Genera tu acta en minutos, con una guía paso a paso intuitiva. ⚡</li>
              <li><strong>Cumplimiento Normativo:</strong> Garantiza la adherencia a la Resolución CGR N° 01-000162, evitando errores y sanciones. ⚖️</li>
              <li><strong>Mitigación de Riesgos:</strong> Protege a los servidores públicos de responsabilidades penales, administrativas, civiles y políticas. 🛡️</li>
              <li><strong>Accesibilidad 24/7:</strong> Disponible en cualquier momento y desde cualquier dispositivo (teléfono, tablet, computador). 📱💻</li>
            </ul>
            <p className="card-text mt-4">
              Únete a la nueva era de la gestión pública eficiente y transparente. ¡Simplifica tus procesos y asegura la rendición de cuentas!
              <br /><br />
              Conoce más y accede a nuestra herramienta en nuestro sitio web.
              <br /><br />
              #AdministracionPublica #Venezuela #ActaDeEntrega #GestionPublica #Transparencia
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">Imágenes de Referencia</h3>
            {/* Contenedor para apilar imágenes verticalmente */}
            <div className="flex flex-col">
              <img src={actaEntregaImage} alt="Acta de Entrega" className="responsive-image-acta" />
              <img src={actaEntregaImage2} alt="Acta de Entrega 2" className="responsive-image-acta" />
            </div>
          </div>
        </div>
      </section>

      {/* Nueva sección de Imágenes Extras */}
      <section className="content-section">
        <h2 className="subtitle">
          <Image className="inline-icon" /> Imágenes Extras
        </h2>
        <div className="card-grid">
          <div className="card">
            <img src={extraImage1} alt="Imagen Extra 1" className="extra-image" />
          </div>
          <div className="card">
            <img src={extraImage2} alt="Imagen Extra 2" className="extra-image" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default PruebasPage;