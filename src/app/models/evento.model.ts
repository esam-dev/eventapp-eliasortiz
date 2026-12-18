import { Categoria } from './categoria.model';

export interface Evento {
  eventoId: number;
  nombre: string;
  descripcion?: string;
  imagen?: string;
  fecha?: string;
  lugar?: string;
  categoria?: Categoria | string;
  categoriaId?: number;
  capacidad?: number;
  cantidadInscriptos?: number;
  estado?: string;
}
