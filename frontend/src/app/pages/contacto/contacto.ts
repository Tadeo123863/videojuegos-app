import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContactoService, MensajeContacto } from '../../services/contacto';


@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="contacto-container">
      <h2> Contáctanos</h2>
      
      <form #contactForm="ngForm" (ngSubmit)="enviarMensaje()" class="contacto-form">
        <div class="form-group">
          <label>Nombre:</label>
          <input 
            type="text" 
            [(ngModel)]="mensaje.nombre" 
            name="nombre" 
            required 
            #nombre="ngModel"
            [class.error]="nombre.invalid && nombre.touched"
          >
          @if (nombre.invalid && nombre.touched) {
            <div class="error-msg">El nombre es requerido</div>
          }
        </div>

        <div class="form-group">
          <label>Correo:</label>
          <input 
            type="email" 
            [(ngModel)]="mensaje.correo" 
            name="correo" 
            required 
            email
            #correo="ngModel"
          >
          @if (correo.invalid && correo.touched) {
            <div class="error-msg">Ingresa un correo válido</div>
          }
        </div>

        <div class="form-group">
          <label>Asunto:</label>
          <input 
            type="text" 
            [(ngModel)]="mensaje.asunto" 
            name="asunto" 
            required
            #asunto="ngModel"
          >
        </div>

        <div class="form-group">
          <label>Mensaje:</label>
          <textarea 
            [(ngModel)]="mensaje.mensaje" 
            name="mensaje" 
            required
            rows="5"
          ></textarea>
        </div>

        <button type="submit" [disabled]="contactForm.invalid" [style.background-color]="contactForm.invalid ? '#ccc' : '#28a745'">
          Enviar Mensaje
        </button>
      </form>

      @if (mensajeEnviado) {
        <div class="mensaje-confirmacion">
           ¡Mensaje enviado correctamente! Te responderemos pronto.
        </div>
      }
    </div>
  `,
  styles: [`
    .contacto-container { max-width: 600px; margin: 2rem auto; padding: 2rem; background: white; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
    h2 { text-align: center; margin-bottom: 2rem; }
    .contacto-form { display: flex; flex-direction: column; gap: 1rem; }
    .form-group { display: flex; flex-direction: column; }
    label { font-weight: bold; margin-bottom: 0.3rem; }
    input, textarea { padding: 0.5rem; border: 1px solid #ddd; border-radius: 4px; }
    input.error, textarea.error { border-color: red; }
    .error-msg { color: red; font-size: 0.8rem; margin-top: 0.2rem; }
    button { padding: 0.8rem; color: white; border: none; border-radius: 4px; cursor: pointer; }
    .mensaje-confirmacion { margin-top: 1rem; padding: 1rem; background: #d4edda; border-radius: 4px; text-align: center; }
  `]
})
export class ContactoComponent {
  private contactoService = inject(ContactoService);
  
  mensaje: MensajeContacto = {
    nombre: '',
    correo: '',
    asunto: '',
    mensaje: ''
  };
  
  mensajeEnviado = false;

  enviarMensaje() {
    this.contactoService.enviarMensaje(this.mensaje).subscribe({
      next: () => {
        this.mensajeEnviado = true;
        this.mensaje = { nombre: '', correo: '', asunto: '', mensaje: '' };
        setTimeout(() => this.mensajeEnviado = false, 3000);
      },
      error: (err) => {
        console.error('Error:', err);
        alert('Hubo un error al enviar el mensaje');
      }
    });
  }
}