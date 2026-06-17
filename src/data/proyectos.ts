export interface Proyecto {
  id: string;
  titulo: string;
  descripcion: string;
  categoria: 'videojuego' | 'animacion' | 'audiovisual';
  tags: string[];
  embedUrl?: string;
  thumbnail?: string;
  url?: string;
  destacado: boolean;
}

export const proyectos: Proyecto[] = [
  {
    id: 'proyecto-1',
    titulo: 'Banda Sonora · Juego Épico',
    descripcion: 'Composición orquestal para RPG de mundo abierto.',
    categoria: 'videojuego',
    tags: ['orquestal', 'rpg'],
    embedUrl: 'https://www.youtube.com/embed/example1',
    destacado: true,
  },
  {
    id: 'proyecto-2',
    titulo: 'Corto Animado · Aventura',
    descripcion: 'Música y diseño sonoro para cortometraje animado.',
    categoria: 'animacion',
    tags: ['diseno-sonoro', 'ambient'],
    embedUrl: 'https://www.youtube.com/embed/example2',
    destacado: true,
  },
  {
    id: 'proyecto-3',
    titulo: 'Spot Publicitario · Marca',
    descripcion: 'Producción musical para campaña audiovisual.',
    categoria: 'audiovisual',
    tags: ['produccion', 'publicidad'],
    embedUrl: 'https://www.youtube.com/embed/example3',
    destacado: false,
  },
];
