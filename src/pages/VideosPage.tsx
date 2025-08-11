import {
  Film,
  Sparkles,
  Workflow,
} from 'lucide-react';
import '../styles/App.css';

const VideosPage = () => {
  const workflowData = [
    {
      paso: '1. Definición del Mensaje',
      descripcion:
        'Establecer el objetivo, público y puntos clave del video de marketing.',
      herramienta: 'N/A (Proceso Manual)',
      notas: 'Esencial para el éxito de la campaña.',
    },
    {
      paso: '2. Generación del Script',
      descripcion:
        'Utilizar un prompt con Gemini para generar un guion conciso y persuasivo para el video de marketing.',
      herramienta: 'Gemini (mediante API en un nodo de Opal)',
      notas: 'Refinar el guion hasta que sea perfecto para el marketing.',
    },
    {
      paso: '3. Generación del Video',
      descripcion:
        'Enviar el script a la funcionalidad de "Generar Videos" de Opal.',
      herramienta: 'Funcionalidad de Generación de Video de Opal',
      notas: 'Se creará un video informativo como base.',
    },
    {
      paso: '4. Descarga y Revisión',
      descripcion: 'Descargar el video generado y revisarlo críticamente.',
      herramienta: 'N/A (Proceso Manual)',
      notas:
        'Evaluar si cumple con el mensaje central, identificar secciones a mejorar.',
    },
    {
      paso: '5. Post-Producción',
      descripcion:
        'Editar el video en software profesional para añadir música, voz en off, branding, efectos y ajustar el ritmo.',
      herramienta: 'Software de Edición de Video Externo',
      notas: 'Esencial para pulir el video y hacerlo más persuasivo.',
    },
    {
      paso: '6. Distribución',
      descripcion:
        'Subir el video final a plataformas de marketing (YouTube, redes sociales).',
      herramienta: 'N/A (Proceso Manual/Integración externa)',
      notas: 'Asegurar la visibilidad y el alcance del video.',
    },
  ];

  return (
    <div className="page-container">
      <h1 className="title">Creación de Videos de Marketing con Opal</h1>
      <p className="description">
        Opal ofrece una potente capacidad para generar videos de marketing
        personalizados, aprovechando la infraestructura de Google Cloud y sus
        servicios de IA. Los videos creados pueden servir como una
        excelente base publicitaria, ya que son descargables, lo que permite
        refinarlos con herramientas de edición profesionales.
      </p>

      <section className="content-section">
        <h2 className="subtitle">
          <Film className="inline-icon" /> Generación de Videos en Opal
        </h2>
        <div className="card-grid">
          <div className="card">
            <h3 className="card-title">Creación Basada en Descripciones</h3>
            <p className="card-text">
              Opal puede interpretar descripciones textuales para ensamblar
              secuencias de video, imágenes y elementos visuales. Es
              ideal para generar rápidamente videos de marketing basados en las
              características de un producto o un mensaje de campaña.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">Contenido Informativo</h3>
            <p className="card-text">
              Los videos generados tienden a ser informativos, presentando datos
              y características de manera concisa. Esto los convierte en una
              buena base para la comunicación de valor de un producto.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">Base Publicitaria Descargable</h3>
            <p className="card-text">
              La posibilidad de descargar el video es una ventaja significativa.
              Permite que el equipo de marketing lo refine con herramientas de
              edición profesionales, añada voces en off, música o efectos visuales
              adicionales.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="subtitle">
          <Sparkles className="inline-icon" /> Detalles a Considerar
        </h2>
        <div className="card-grid">
          <div className="card">
            <h3 className="card-title">Divagación del Contenido</h3>
            <p className="card-text">
              Es posible que los videos generados automáticamente incluyan
              información que no es directamente relevante para el mensaje central,
              debido a que la IA busca contextualizar ampliamente el tema.
            </p>
          </div>
          <div className="card">
            <h3 className="card-title">Falta de Toque Emocional</h3>
            <p className="card-text">
              Los videos son informativos por naturaleza, lo cual es excelente
              para comunicar hechos, pero podrían carecer del toque emocional o
              persuasivo que una campaña de marketing efectiva a menudo requiere.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h2 className="subtitle">
          <Workflow className="inline-icon" /> Flujo de Trabajo Sugerido
        </h2>
        <div className="comparison-table-container">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Paso</th>
                <th>Descripción</th>
                <th>Herramienta</th>
                <th>Notas</th>
              </tr>
            </thead>
            <tbody>
              {workflowData.map((row, index) => (
                <tr key={index}>
                  <td className="w-1/4">{row.paso}</td>
                  <td className="w-1/4">{row.descripcion}</td>
                  <td className="w-1/4">{row.herramienta}</td>
                  <td className="w-1/4">{row.notas}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default VideosPage;
