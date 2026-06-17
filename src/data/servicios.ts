export interface Servicio {
  id: string;
  titulo: string;
  descripcion: string;
  detalles: string[];
  icon: string;
}

export const servicios: Servicio[] = [
  {
    id: 'composicion',
    titulo: 'Composición Musical',
    descripcion: 'Música original para videojuegos, animación y proyectos audiovisuales.',
    detalles: [
      'Composición orquestal, electrónica e híbrida',
      'Temas principales, ambient y efectos musicales',
      'Adaptación a estilo y narrativa del proyecto',
      'Entregas en formatos estéreo, 5.1 y stems',
    ],
    icon: '🎵',
  },
  {
    id: 'produccion',
    titulo: 'Producción Musical',
    descripcion: 'Grabación, mezcla y masterización de proyectos musicales.',
    detalles: [
      'Grabación y edición de audio profesional',
      'Mezcla y masterización para distribución digital',
      'Producción virtual con librerías de alta calidad',
      'Colaboración remota vía sesiones compartidas',
    ],
    icon: '🎛️',
  },
  {
    id: 'clases',
    titulo: 'Clases de Música',
    descripcion: 'Formación en composición, producción y teoría musical.',
    detalles: [
      'Composición y arreglos musicales',
      'Producción en DAW (Reaper, Ableton Live)',
      'Teoría musical y armonía aplicada',
      'Clases individuales online o presenciales',
    ],
    icon: '🎹',
  },
];
