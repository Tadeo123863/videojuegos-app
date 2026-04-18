import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CarritoService, CarritoItem } from '../../services/carrito';
import { CurrencyPipe, NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [RouterLink, NgFor, NgIf, CurrencyPipe],
  template: `
    <div class="carrito-container">
      <h1> Mi Carrito de Compras</h1>
      
      <div *ngIf="carritoService.carrito().length > 0; else carritoVacio">
        <div class="carrito-grid">
          <div class="carrito-items">
            <div class="item-header">
              <span>Producto</span>
              <span>Precio</span>
              <span>Cantidad</span>
              <span>Subtotal</span>
              <span></span>
            </div>
            
            <div class="item" *ngFor="let item of carritoService.carrito()">
              <div class="item-info">
                <img [src]="item.imagen" [alt]="item.nombre" class="item-img">
                <span class="item-nombre">{{ item.nombre }}</span>
              </div>
              <div class="item-precio">{{ item.precio | currency:'USD':'symbol':'1.2-2' }}</div>
              <div class="item-cantidad">
                <button (click)="actualizarCantidad(item.id, item.cantidad - 1)" class="btn-cantidad">-</button>
                <span>{{ item.cantidad }}</span>
                <button (click)="actualizarCantidad(item.id, item.cantidad + 1)" class="btn-cantidad">+</button>
              </div>
              <div class="item-subtotal">{{ (item.precio * item.cantidad) | currency:'USD':'symbol':'1.2-2' }}</div>
              <div class="item-eliminar">
                <button (click)="eliminarItem(item.id)" class="btn-eliminar">🗑️</button>
              </div>
            </div>
          </div>
          
          <div class="carrito-resumen">
            <h3>Resumen del Pedido</h3>
            <div class="resumen-linea">
              <span>Subtotal:</span>
              <span>{{ carritoService.total() | currency:'USD':'symbol':'1.2-2' }}</span>
            </div>
            <div class="resumen-linea">
              <span>Envío:</span>
              <span>Grátis</span>
            </div>
            <div class="resumen-linea total">
              <span>Total:</span>
              <span>{{ carritoService.total() | currency:'USD':'symbol':'1.2-2' }}</span>
            </div>
            <button (click)="vaciarCarrito()" class="btn-vaciar">Vaciar Carrito</button>
            <button class="btn-comprar" [disabled]="carritoService.carrito().length === 0">
              Proceder al Pago
            </button>
            <a routerLink="/catalogo" class="btn-seguir">← Seguir Comprando</a>
          </div>
        </div>
      </div>
      
      <ng-template #carritoVacio>
        <div class="carrito-vacio">
          <p> Tu carrito está vacío</p>
          <a routerLink="/catalogo" class="btn-comprar">Ir al Catálogo</a>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .carrito-container {
      max-width: 1200px;
      margin: 2rem auto;
      padding: 1rem;
    }
    h1 {
      text-align: center;
      margin-bottom: 2rem;
      color: #333;
    }
    .carrito-grid {
      display: grid;
      grid-template-columns: 1fr 350px;
      gap: 2rem;
    }
    .carrito-items {
      background: white;
      border-radius: 10px;
      padding: 1rem;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    .item-header {
      display: grid;
      grid-template-columns: 3fr 1fr 1.5fr 1.5fr 0.5fr;
      padding: 1rem;
      background: #f8f9fa;
      border-radius: 8px;
      font-weight: bold;
      margin-bottom: 1rem;
    }
    .item {
      display: grid;
      grid-template-columns: 3fr 1fr 1.5fr 1.5fr 0.5fr;
      align-items: center;
      padding: 1rem;
      border-bottom: 1px solid #eee;
    }
    .item-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .item-img {
      width: 60px;
      height: 60px;
      object-fit: cover;
      border-radius: 8px;
    }
    .item-nombre {
      font-weight: 500;
    }
    .item-cantidad {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .btn-cantidad {
      width: 30px;
      height: 30px;
      border: 1px solid #ddd;
      background: white;
      border-radius: 5px;
      cursor: pointer;
      font-size: 1.2rem;
    }
    .btn-cantidad:hover {
      background: #f0f0f0;
    }
    .btn-eliminar {
      background: none;
      border: none;
      cursor: pointer;
      font-size: 1.2rem;
    }
    .carrito-resumen {
      background: white;
      border-radius: 10px;
      padding: 1.5rem;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      height: fit-content;
    }
    .carrito-resumen h3 {
      margin-bottom: 1rem;
      border-bottom: 2px solid #f0f0f0;
      padding-bottom: 0.5rem;
    }
    .resumen-linea {
      display: flex;
      justify-content: space-between;
      margin: 0.8rem 0;
    }
    .total {
      font-size: 1.3rem;
      font-weight: bold;
      border-top: 2px solid #f0f0f0;
      padding-top: 0.8rem;
      margin-top: 0.8rem;
    }
    button, .btn-seguir {
      width: 100%;
      padding: 0.8rem;
      margin-top: 0.8rem;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 1rem;
      text-align: center;
      display: block;
      text-decoration: none;
    }
    .btn-vaciar {
      background: #6c757d;
      color: white;
    }
    .btn-comprar {
      background: #28a745;
      color: white;
    }
    .btn-comprar:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
    .btn-seguir {
      background: #667eea;
      color: white;
    }
    .carrito-vacio {
      text-align: center;
      padding: 3rem;
      background: white;
      border-radius: 10px;
    }
    .carrito-vacio p {
      font-size: 1.2rem;
      margin-bottom: 1rem;
    }
    @media (max-width: 900px) {
      .carrito-grid {
        grid-template-columns: 1fr;
      }
      .item-header, .item {
        grid-template-columns: 2fr 1fr 1fr 1fr 0.5fr;
        font-size: 0.8rem;
      }
    }
  `]
})
export class CarritoComponent {
  carritoService = inject(CarritoService);

  actualizarCantidad(id: number, nuevaCantidad: number) {
    this.carritoService.actualizarCantidad(id, nuevaCantidad);
  }

  eliminarItem(id: number) {
    this.carritoService.eliminarDelCarrito(id);
  }

  vaciarCarrito() {
    if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
      this.carritoService.vaciarCarrito();
    }
  }
}