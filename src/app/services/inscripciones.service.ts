import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { Inscripcion, InscripcionRequest } from '../models/inscripcion.model';

@Injectable({ providedIn: 'root' })
export class InscripcionesService {
  private readonly baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  registrarInscripcion(payload: InscripcionRequest): Observable<ApiResponse<Inscripcion> | any> {
    return this.http.post(`${this.baseUrl}/api/inscripciones`, payload);
  }

  getInscripcionesPorDocumento(documento: string): Observable<ApiResponse<Inscripcion[]>> {
    return this.http.get<ApiResponse<Inscripcion[]>>(`${this.baseUrl}/api/inscripciones/${encodeURIComponent(documento)}`);
  }
}
