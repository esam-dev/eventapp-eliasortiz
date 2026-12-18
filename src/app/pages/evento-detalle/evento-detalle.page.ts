import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
  IonButton, IonSpinner, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle,
  IonCardContent, IonImg, IonBadge, IonItem, IonLabel, IonList
} from '@ionic/angular';
import { EventosService } from '../../services/eventos.service';
import { Evento } from '../../models/evento.model';

@Component({
  selector: 'app-evento-detalle',
  standalone: true,
  templateUrl: './evento-detalle.page.html',
  styleUrls: ['./evento-detalle.page.scss'],
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
    IonButton, IonSpinner, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle,
    IonCardContent, IonImg, IonBadge, IonItem, IonLabel, IonList
  ],
})
export class EventoDetallePage implements OnInit {
  evento: Evento | null = null;
  cargando = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private eventosService: EventosService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.cargarEvento(id);
    } else {
      this.error = 'No se recibió el identificador del evento.';
    }
  }

  cargarEvento(id: string): void {
    this.cargando = true;
    this.error = '';
    this.eventosService.getEventoById(id).subscribe({
      next: (res) => {
        this.evento = res.data ?? null;
        this.cargando = false;
      },
      error: () => {
        this.error = 'No se pudo cargar el detalle del evento.';
        this.cargando = false;
      },
    });
  }

  irAInscripcion(): void {
    if (this.evento) {
      this.router.navigate(['/eventos', this.evento.eventoId, 'inscripcion']);
    }
  }

  puedeInscribirse(): boolean {
    // TODO: ajustar según el campo/valor real de "estado" que devuelva la API
    const estado = (this.evento?.estado || '').toLowerCase();
    if (!estado) return true;
    return !estado.includes('finaliz') && !estado.includes('cancel');
  }
}
