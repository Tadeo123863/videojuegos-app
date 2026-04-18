import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MensajeContacto {
  nombre: string;
  correo: string;
  asunto: string;
  mensaje: string;
}

@Injectable({ providedIn: 'root' })
export class ContactoService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/messages';

  enviarMensaje(mensaje: MensajeContacto): Observable<any> {
    return this.http.post(this.apiUrl, mensaje);
  }
}