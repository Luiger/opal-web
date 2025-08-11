import {
  XCircle,
  Cloud,
  Database,
  CaseUpper,
  Workflow,
  Wand2,
  Code2,
  Gem,
  Image,
  Video,
  ClipboardList,
  Layers,
  Repeat2,
  Plug,
  Calendar,
  Mail,
  FileText,
  FileSpreadsheet,
  Cpu,
} from 'lucide-react';
import '../styles/App.css';

const GeneralInfo = () => {
  const comparativeData = [
    {
      caracteristica: 'Tipo',
      opal: 'Herramienta de automatización y orquestación de flujos de trabajo.',
      n8n: 'Herramienta de automatización de código abierto.',
      zapier: 'Plataforma de automatización de código bajo/sin código (no-code).',
      make: 'Plataforma de automatización de código bajo/sin código (no-code).',
    },
    {
      caracteristica: 'Flexibilidad',
      opal: 'Buena para flujos de trabajo personalizados, especialmente en el ecosistema de Google.',
      n8n: 'Muy alta, permite lógica compleja y código personalizado.',
      zapier: 'Alta, para integraciones de aplicaciones de terceros.',
      make: 'Muy alta, permite flujos complejos y múltiples escenarios.',
    },
    {
      caracteristica: 'Escalabilidad',
      opal: 'Escalable en el ecosistema de Google Cloud.',
      n8n: 'Alta, escalable con infraestructura propia (self-hosted).',
      zapier: 'Limitada por planes y uso, escalable a través de suscripciones.',
      make: 'Limitada por planes y uso, escalable a través de suscripciones.',
    },
    {
      caracteristica: 'Uso Específico',
      opal: 'Ideal para desarrolladores en Google Cloud.',
      n8n: 'Orientado a desarrolladores y usuarios técnicos.',
      zapier: 'Orientado a usuarios de negocio, marketing y ventas.',
      make: 'Orientado a usuarios de negocio y automatizaciones complejas.',
    },
  ];

  return (
    <div className="page-container">
      <h1 className="title">Opal: Información General</h1>
      <p className="description">
        Se destacan sus capacidades, limitaciones, comparaciones con
        otras herramientas, escalabilidad, integración con Google Cloud y planes
        futuros.
      </p>

      <section className="content-section">
        <h2 className="subtitle">
          <XCircle className="inline-icon" /> Limitaciones Actuales
        </h2>
        <div className="card-grid-horizontal">
          <div className="card">
            <h3 className="card-title">
              <Plug size={20} className="inline-icon" /> Integraciones Limitadas
            </h3>
            <p className="card-text">
              El número de conectores pre-construidos para aplicaciones y
              servicios de terceros es limitado.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">
              <ClipboardList size={20} className="inline-icon" /> Curva de Aprendizaje
            </h3>
            <p className="card-text">
              Para usuarios no técnicos, la configuración de flujos de trabajo
              complejos puede requerir una curva de aprendizaje inicial.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">
              <Layers size={20} className="inline-icon" /> Transformación de Datos
            </h3>
            <p className="card-text">
              Las capacidades nativas para transformaciones de datos complejas
              son menos robustas que las de herramientas ETL dedicadas.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">
              <ClipboardList size={20} className="inline-icon" /> Monitoreo y Depuración
            </h3>
            <p className="card-text">
              Las herramientas para monitorear el rendimiento y depurar errores
              podrían mejorar.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="subtitle">
          <Repeat2 className="inline-icon" /> Comparativa con Otras Herramientas
        </h2>
        <div className="comparison-table-container">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Característica</th>
                <th>Opal</th>
                <th>N8N</th>
                <th>Zapier</th>
                <th>Make</th>
              </tr>
            </thead>
            <tbody>
              {comparativeData.map((row, index) => (
                <tr key={index}>
                  {Object.values(row).map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="content-section">
        <h2 className="subtitle">
          <Database className="inline-icon" /> Escalabilidad y Conexiones
        </h2>
        <p className="description">
          Opal está diseñado para ser altamente escalable con la
          infraestructura de Google Cloud y se conecta a diversas bases de
          datos como:
        </p>
        <div className="card-grid">
          <div className="card">
            <h3 className="card-title">Bases de datos SQL</h3>
            <p className="card-text">
              PostgreSQL, MySQL, SQL Server (vía conectores o APIs).
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">Bases de datos NoSQL</h3>
            <p className="card-text">
              Firestore, Cloud Datastore, MongoDB (vía conectores o APIs).
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">Data Warehouses</h3>
            <p className="card-text">BigQuery (integración nativa y optimizada).</p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="subtitle">
          <Cloud className="inline-icon" /> Conexión con el Entorno de Google Cloud
        </h2>
        <div className="card-grid">
          <div className="card">
            <h3 className="card-title">Google Cloud Platform (GCP)</h3>
            <p className="card-text">
              Interacción con servicios como Cloud Storage, Cloud Functions, Pub/Sub, Vertex AI, etc. Esto permite construir flujos de trabajo dinámicos y automatizaciones inteligentes.
            </p>
            <h3 className="card-title" style={{ marginTop: '1rem' }}>Capacidades de Automatización</h3>
            {/* Se ajusta el color del texto a blanco para una mejor legibilidad */}
            <ul className="list-more-spaced">
              <li><FileText size={18} className="inline-icon" />Lógica Condicional y Ramificación: <span className="card-text">Permite crear flujos de trabajo que se adaptan a diferentes escenarios.</span></li>
              <li><FileSpreadsheet size={18} className="inline-icon" />Bucles e Iteraciones: <span className="card-text">Capacidad para procesar colecciones de datos, como filas de una hoja de cálculo.</span></li>
              <li><Mail size={18} className="inline-icon" />Manejo de Errores y Reintentos: <span className="card-text">Configuración para gestionar fallos y reintentos automáticos.</span></li>
              <li><Calendar size={18} className="inline-icon" />Programación y Disparadores: <span className="card-text">Posibilidad de iniciar flujos de trabajo en horarios específicos o en respuesta a eventos.</span></li>
            </ul>
          </div>
          <div className="card">
            <h3 className="card-title">Google Workspace</h3>
            {/* Se ajusta el espaciado de la lista */}
            <ul className="list-more-spaced">
              <li style={{ paddingBottom: '0.75rem' }}><FileText size={18} className="inline-icon" /> Documentos de Google</li>
              <li style={{ paddingBottom: '0.75rem' }}><FileSpreadsheet size={18} className="inline-icon" /> Hojas de Cálculo de Google</li>
              <li style={{ paddingBottom: '0.75rem' }}><Mail size={18} className="inline-icon" /> Gmail</li>
              <li style={{ paddingBottom: '0.75rem' }}><Calendar size={18} className="inline-icon" /> Google Calendar</li>
              <li style={{ paddingBottom: '0.75rem' }}><Cloud size={18} className="inline-icon" /> Google Drive</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="subtitle">
          <Workflow className="inline-icon" /> 5 Casos de Uso
        </h2>
        <ul className="feature-list">
          <li className="feature-item">
            <span className="feature-icon">1.</span>
            <p>
              <strong>Automatización de Informes Financieros:</strong> Extraer
              datos de Hojas de Cálculo y generar informes.
            </p>
          </li>
          <li className="feature-item">
            <span className="feature-icon">2.</span>
            <p>
              <strong>Gestión de Solicitudes de Soporte:</strong> Monitorear
              Gmail para nuevas solicitudes y crear una fila en una hoja de
              cálculo.
            </p>
          </li>
          <li className="feature-item">
            <span className="feature-icon">3.</span>
            <p>
              <strong>Procesamiento de Comentarios:</strong> Recopilar
              comentarios de formularios y analizar el sentimiento.
            </p>
          </li>
          <li className="feature-item">
            <span className="feature-icon">4.</span>
            <p>
              <strong>Sincronización de Datos:</strong> Sincronizar
              automáticamente datos de un sistema externo a una Hoja de Cálculo.
            </p>
          </li>
          <li className="feature-item">
            <span className="feature-icon">5.</span>
            <p>
              <strong>Gestión de Proyectos:</strong> Crear tareas en un sistema
              de gestión basado en Hojas de Cálculo.
            </p>
          </li>
        </ul>
      </section>

      <section className="content-section">
        <h2 className="subtitle">
          <Cpu className="inline-icon" /> Integración con Servicios de IA
        </h2>
        <p className="description">
          Opal puede aprovechar y integrar de manera nativa una amplia gama de
          servicios de IA de Google para enriquecer flujos de trabajo.
        </p>
        <div className="card-grid">
          <div className="card">
            <h3 className="card-title">
              <Gem className="inline-icon" /> Modelos de Gemini
            </h3>
            <p className="card-text">
              Integración con Gemini Flash, Pro y Ultra para tareas de
              lenguaje natural.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">
              <Image className="inline-icon" /> Creación de Imagen
            </h3>
            <p className="card-text">
              Orquestar flujos para generar imágenes a través de la API de
              Imagen de Google.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">
              <Video className="inline-icon" /> Análisis de Video
            </h3>
            <p className="card-text">
              Utilizar Video AI para analizar contenido de video y extraer
              información.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="subtitle">
          <Wand2 className="inline-icon" /> Utilización de Opal desde Cero
        </h2>
        <div className="card-grid">
          <div className="card">
            <h3 className="card-title">
              <CaseUpper className="inline-icon" /> Creación por Prompt
            </h3>
            <p className="card-text">
              Describe en lenguaje natural la funcionalidad deseada para tu
              aplicación.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">
              <Code2 className="inline-icon" /> Creación en Workflows
            </h3>
            <p className="card-text">
              Construye flujos de trabajo arrastrando y soltando nodos para un
              control granular.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GeneralInfo;
