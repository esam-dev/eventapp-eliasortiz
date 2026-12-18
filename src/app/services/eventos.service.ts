import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { Categoria } from '../models/categoria.model';
import { Evento } from '../models/evento.model';

@Injectable({ providedIn: 'root' })
export class EventosService {
  private readonly baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  getCategorias(): Observable<ApiResponse<Categoria[]>> {
    return this.http.get<ApiResponse<Categoria[]>>(`${this.baseUrl}/api/categorias`);
  }

  getEventos(filtros?: { buscar?: string; categoriaId?: number | string }): Observable<ApiResponse<Evento[]>> {
    let params = new HttpParams();
    if (filtros?.buscar) {
      params = params.set('buscar', filtros.buscar);
    }
    if (filtros?.categoriaId !== undefined && filtros?.categoriaId !== null && filtros?.categoriaId !== '') {
      params = params.set('categoriaId', String(filtros.categoriaId));
    }
    return this.http.get<ApiResponse<Evento[]>>(`${this.baseUrl}/api/eventos`, { params });
  }

  getEventoById(id: number | string): Observable<ApiResponse<Evento>> {
    return this.http.get<ApiResponse<Evento>>(`${this.baseUrl}/api/eventos/${id}`);
  }
}
