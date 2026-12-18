import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonSearchbar, IonSelect,
  IonSelectOption, IonList, IonItem, IonLabel, IonButton, IonSpinner,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonImg, IonChip, IonButtons, IonIcon, IonRefresher, IonRefresherContent
} from '@ionic/angular';
import { EventosService } from '../../services/eventos.service';
import { Categoria } from '../../models/categoria.model';
import { Evento } from '../../models/evento.model';

@Component({
  selector: 'app-eventos',
  standalone: true,
  templateUrl: './eventos.page.html',
  styleUrls: ['./eventos.page.scss'],
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonSearchbar, IonSelect,
    IonSelectOption, IonList, IonItem, IonLabel, IonButton, IonSpinner,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonImg, IonChip, IonButtons, IonIcon, IonRefresher, IonRefresherContent
  ],
})
export class EventosPage implements OnInit {
  eventos: Evento[] = [];
  categorias: Categoria[] = [];
  buscar = '';
  categoriaId: number | string = '';
  cargando = false;
  error = '';

  constructor(
    private eventosService: EventosService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarCategorias();
    this.cargarEventos();
  }

  cargarCategorias(): void {
    this.eventosService.getCategorias().subscribe({
      next: (res) => {
        this.categorias = res.data ?? [];
      },
      error: () => {
        // TODO: mostrar mensaje de error al usuario
        this.categorias = [];
      },
    });
  }

  cargarEventos(): void {
    this.cargando = true;
    this.error = '';
    this.eventosService.getEventos({
      buscar: this.buscar || undefined,
      categoriaId: this.categoriaId || undefined,
    }).subscribe({
      next: (res) => {
        this.eventos = res.data ?? [];
        this.cargando = false;
      },
      error: () => {
        this.error = 'No se pudieron cargar los eventos.';
        this.cargando = false;
      },
    });
  }

  onBuscarChange(): void {
    this.cargarEventos();
  }

  onCategoriaChange(): void {
    this.cargarEventos();
  }

  verDetalle(evento: Evento): void {
    this.router.navigate(['/eventos', evento.eventoId]);
  }

  irAMisInscripciones(): void {
    this.router.navigate(['/mis-inscripciones']);
  }
}
