export interface InscripcionRequest {
  eventoId: number;
  nombreCompleto: string;
  documento: string;
  email: string;
  telefono: string;
}

export interface Inscripcion {
  inscripcionId?: number;
  eventoId?: number;
  nombreEvento?: string;
  fechaEvento?: string;
  lugar?: string;
  fechaInscripcion?: string;
  estado?: string;
  nombreCompleto?: string;
  documento?: string;
  email?: string;
  telefono?: string;
}
